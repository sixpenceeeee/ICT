import { Viewport3D, mountExperiment, mountApparatus, ensureWorkspaceStyles, React, createRoot } from "./_shared/runtime.js";
import * as apparatus from "./apparatus/index.js";
import { loadApparatus, mountApparatusById, listApparatus, APPARATUS_LOADERS } from "./apparatus/index.js";

export const catalog = {
  "totalExperiments": 143,
  "totalApparatus": 343,
  "bySubject": {
    "physics": 60,
    "chemistry": 45,
    "biology": 23,
    "geography": 15
  },
  "experiments": [
    {
      "id": "686ff248a83d",
      "sceneId": "bio-leaf-structure",
      "title": "叶片结构",
      "subject": "biology",
      "subjectZh": "生物",
      "stage": "junior",
      "stageZh": "初中",
      "topic": "植物器官与光合作用",
      "path": "./experiments/biology/bio-leaf-structure/index.js",
      "manifestPath": "./experiments/biology/bio-leaf-structure/manifest.json",
      "defaults": {
        "part": 0,
        "spread": 35
      },
      "fields": [
        {
          "key": "part",
          "label": "选择观察组织",
          "min": 0,
          "max": 5,
          "step": 1,
          "unit": "",
          "options": [
            {
              "value": 0,
              "label": "完整横切面"
            },
            {
              "value": 1,
              "label": "上表皮"
            },
            {
              "value": 2,
              "label": "栅栏组织"
            },
            {
              "value": 3,
              "label": "海绵组织"
            },
            {
              "value": 4,
              "label": "叶脉"
            },
            {
              "value": 5,
              "label": "下表皮与气孔"
            }
          ]
        },
        {
          "key": "spread",
          "label": "层间展开",
          "min": 0,
          "max": 100,
          "step": 5,
          "unit": "%"
        }
      ],
      "sharedApparatus": [
        "BioSpecimenBench",
        "LabelBadge",
        "ActionButton",
        "CylinderRod",
        "Polyline3D",
        "BioLeafStructureModel"
      ]
    },
    {
      "id": "d0390bb7e7ae",
      "sceneId": "bio-leaf-starch",
      "title": "绿叶在光下制造有机物",
      "subject": "biology",
      "subjectZh": "生物",
      "stage": "junior",
      "stageZh": "初中",
      "topic": "植物器官与光合作用",
      "path": "./experiments/biology/bio-leaf-starch/index.js",
      "manifestPath": "./experiments/biology/bio-leaf-starch/manifest.json",
      "defaults": {
        "dark": 1,
        "light": 1,
        "cover": 40,
        "alcohol": 1,
        "iodine": 1
      },
      "fields": [
        {
          "key": "dark",
          "label": "已充分暗处理",
          "min": 0,
          "max": 1,
          "step": 1,
          "unit": "",
          "options": [
            {
              "value": 1,
              "label": "是"
            },
            {
              "value": 0,
              "label": "否"
            }
          ]
        },
        {
          "key": "light",
          "label": "随后充分照光",
          "min": 0,
          "max": 1,
          "step": 1,
          "unit": "",
          "options": [
            {
              "value": 1,
              "label": "是"
            },
            {
              "value": 0,
              "label": "否"
            }
          ]
        },
        {
          "key": "cover",
          "label": "两面遮光带宽度",
          "min": 20,
          "max": 60,
          "step": 10,
          "unit": "%（叶长）"
        },
        {
          "key": "alcohol",
          "label": "酒精水浴充分脱色",
          "min": 0,
          "max": 1,
          "step": 1,
          "unit": "",
          "options": [
            {
              "value": 1,
              "label": "是"
            },
            {
              "value": 0,
              "label": "否"
            }
          ]
        },
        {
          "key": "iodine",
          "label": "滴加碘液",
          "min": 0,
          "max": 1,
          "step": 1,
          "unit": "",
          "options": [
            {
              "value": 1,
              "label": "是"
            },
            {
              "value": 0,
              "label": "否"
            }
          ]
        }
      ],
      "sharedApparatus": [
        "HotPlateHeater",
        "GlassVessel",
        "ReactionBeaker",
        "DropperPipette",
        "ReagentBottle",
        "ChemStand",
        "TestTubeClamp",
        "LiquidFill",
        "LabBench",
        "BottleLabel",
        "LabelBadge",
        "ActionButton",
        "MetalBlock",
        "CylinderRod",
        "Polyline3D",
        "StainedLeafSpecimen"
      ]
    },
    {
      "id": "88d4bd68848d",
      "sceneId": "bio-breathing",
      "title": "模拟膈肌运动与肺通气",
      "subject": "biology",
      "subjectZh": "生物",
      "stage": "junior",
      "stageZh": "初中",
      "topic": "人体结构与功能",
      "path": "./experiments/biology/bio-breathing/index.js",
      "manifestPath": "./experiments/biology/bio-breathing/manifest.json",
      "defaults": {
        "pull": 0,
        "sealed": 1,
        "airway": 1
      },
      "fields": [
        {
          "key": "pull",
          "label": "膜中央位移（下拉为正）",
          "min": -100,
          "max": 100,
          "step": 5,
          "unit": "%行程"
        },
        {
          "key": "sealed",
          "label": "钟罩保持密封",
          "min": 0,
          "max": 1,
          "step": 1,
          "unit": "",
          "options": [
            {
              "value": 1,
              "label": "是"
            },
            {
              "value": 0,
              "label": "否"
            }
          ]
        },
        {
          "key": "airway",
          "label": "气管保持通畅",
          "min": 0,
          "max": 1,
          "step": 1,
          "unit": "",
          "options": [
            {
              "value": 1,
              "label": "是"
            },
            {
              "value": 0,
              "label": "否"
            }
          ]
        }
      ],
      "sharedApparatus": [
        "GlassTube",
        "RubberStopper",
        "LabBench",
        "LabelBadge",
        "ActionButton",
        "MetalBlock",
        "CylinderRod",
        "Polyline3D",
        "LungBellJarModel"
      ]
    },
    {
      "id": "369ad62a6b8f",
      "sceneId": "chem-oxygen",
      "title": "高锰酸钾分解制取氧气",
      "subject": "chemistry",
      "subjectZh": "化学",
      "stage": "junior",
      "stageZh": "初中",
      "topic": "空气与气体",
      "path": "./experiments/chemistry/chem-oxygen/index.js",
      "manifestPath": "./experiments/chemistry/chem-oxygen/manifest.json",
      "defaults": {
        "mass": 1,
        "heat": 1
      },
      "fields": [
        {
          "key": "mass",
          "label": "初始高锰酸钾",
          "min": 0.5,
          "max": 2,
          "step": 0.5,
          "unit": "g"
        },
        {
          "key": "heat",
          "label": "加热条件",
          "min": 0,
          "max": 1,
          "step": 1,
          "unit": "",
          "options": [
            {
              "value": 0,
              "label": "不加热"
            },
            {
              "value": 1,
              "label": "加热"
            }
          ]
        }
      ],
      "sharedApparatus": [
        "AlcoholLamp",
        "Flame",
        "GlassVessel",
        "GraduatedCylinder",
        "GlassTube",
        "RubberStopper",
        "ChemStand",
        "TestTubeClamp",
        "LiquidFill",
        "SolidHeap",
        "ParticleCloud",
        "LabBench",
        "LabelBadge",
        "ActionButton",
        "MetalBlock",
        "CylinderRod"
      ]
    },
    {
      "id": "880792910eeb",
      "sceneId": "chem-iron-burn",
      "title": "铁丝在氧气中燃烧",
      "subject": "chemistry",
      "subjectZh": "化学",
      "stage": "junior",
      "stageZh": "初中",
      "topic": "空气与气体",
      "path": "./experiments/chemistry/chem-iron-burn/index.js",
      "manifestPath": "./experiments/chemistry/chem-iron-burn/manifest.json",
      "defaults": {
        "mass": 0.3,
        "oxygen": 200,
        "ignite": 1
      },
      "fields": [
        {
          "key": "mass",
          "label": "铁丝初始质量",
          "min": 0.1,
          "max": 0.6,
          "step": 0.1,
          "unit": "g"
        },
        {
          "key": "oxygen",
          "label": "纯氧初始体积",
          "min": 100,
          "max": 300,
          "step": 50,
          "unit": "mL"
        },
        {
          "key": "ignite",
          "label": "引燃条件",
          "min": 0,
          "max": 1,
          "step": 1,
          "unit": "",
          "options": [
            {
              "value": 0,
              "label": "未引燃"
            },
            {
              "value": 1,
              "label": "已引燃"
            }
          ]
        }
      ],
      "sharedApparatus": [
        "Flame",
        "GlassVessel",
        "ReagentBottle",
        "ChemStand",
        "TestTubeClamp",
        "LiquidFill",
        "SolidHeap",
        "ParticleCloud",
        "LabBench",
        "BottleLabel",
        "LabelBadge",
        "ActionButton",
        "MetalBlock",
        "CylinderRod",
        "Polyline3D"
      ]
    },
    {
      "id": "4454161abbe0",
      "sceneId": "chem-electrolysis",
      "title": "水的组成",
      "subject": "chemistry",
      "subjectZh": "化学",
      "stage": "junior",
      "stageZh": "初中",
      "topic": "物质组成与微观结构",
      "path": "./experiments/chemistry/chem-electrolysis/index.js",
      "manifestPath": "./experiments/chemistry/chem-electrolysis/manifest.json",
      "defaults": {
        "current": 1,
        "seconds": 180,
        "connected": 1
      },
      "fields": [
        {
          "key": "current",
          "label": "电解电流",
          "min": 0.5,
          "max": 2,
          "step": 0.5,
          "unit": "A"
        },
        {
          "key": "seconds",
          "label": "实际电解时长",
          "min": 60,
          "max": 300,
          "step": 60,
          "unit": "s"
        },
        {
          "key": "connected",
          "label": "电路",
          "min": 0,
          "max": 1,
          "step": 1,
          "unit": "",
          "options": [
            {
              "value": 0,
              "label": "断开"
            },
            {
              "value": 1,
              "label": "接通"
            }
          ]
        }
      ],
      "sharedApparatus": [
        "GlassVessel",
        "GraduatedCylinder",
        "GlassTube",
        "ChemStand",
        "TestTubeClamp",
        "LiquidFill",
        "ParticleCloud",
        "LabBench",
        "LabelBadge",
        "ActionButton",
        "MetalBlock",
        "CylinderRod"
      ]
    },
    {
      "id": "ecd245064cbf",
      "sceneId": "chem-dust",
      "title": "粉尘爆炸",
      "subject": "chemistry",
      "subjectZh": "化学",
      "stage": "junior",
      "stageZh": "初中",
      "topic": "燃烧与化学反应",
      "path": "./experiments/chemistry/chem-dust/index.js",
      "manifestPath": "./experiments/chemistry/chem-dust/manifest.json",
      "defaults": {
        "dispersed": 1,
        "ignition": 1,
        "closed": 1
      },
      "fields": [
        {
          "key": "dispersed",
          "label": "粉末状态",
          "min": 0,
          "max": 1,
          "step": 1,
          "unit": "",
          "options": [
            {
              "value": 0,
              "label": "成堆"
            },
            {
              "value": 1,
              "label": "分散悬浮"
            }
          ]
        },
        {
          "key": "ignition",
          "label": "点火源",
          "min": 0,
          "max": 1,
          "step": 1,
          "unit": "",
          "options": [
            {
              "value": 0,
              "label": "无"
            },
            {
              "value": 1,
              "label": "有"
            }
          ]
        },
        {
          "key": "closed",
          "label": "空间条件",
          "min": 0,
          "max": 1,
          "step": 1,
          "unit": "",
          "options": [
            {
              "value": 0,
              "label": "开放"
            },
            {
              "value": 1,
              "label": "带盖受限"
            }
          ]
        }
      ],
      "sharedApparatus": [
        "Flame",
        "GlassTube",
        "SolidHeap",
        "ParticleCloud",
        "LabBench",
        "LabelBadge",
        "ActionButton",
        "MetalBlock",
        "CylinderRod"
      ]
    },
    {
      "id": "425ddaed770b",
      "sceneId": "chem-reduction",
      "title": "一氧化碳还原氧化铁",
      "subject": "chemistry",
      "subjectZh": "化学",
      "stage": "junior",
      "stageZh": "初中",
      "topic": "金属与氧化还原",
      "path": "./experiments/chemistry/chem-reduction/index.js",
      "manifestPath": "./experiments/chemistry/chem-reduction/manifest.json",
      "defaults": {
        "mass": 1,
        "co": 20,
        "flow": 1,
        "heat": 1
      },
      "fields": [
        {
          "key": "mass",
          "label": "氧化铁初始质量",
          "min": 1,
          "max": 5,
          "step": 1,
          "unit": "g"
        },
        {
          "key": "co",
          "label": "本次 CO 总量",
          "min": 10,
          "max": 120,
          "step": 10,
          "unit": "mmol"
        },
        {
          "key": "flow",
          "label": "CO 供气",
          "min": 0,
          "max": 1,
          "step": 1,
          "unit": "",
          "options": [
            {
              "value": 0,
              "label": "关闭"
            },
            {
              "value": 1,
              "label": "开启"
            }
          ]
        },
        {
          "key": "heat",
          "label": "反应管加热",
          "min": 0,
          "max": 1,
          "step": 1,
          "unit": "",
          "options": [
            {
              "value": 0,
              "label": "不加热"
            },
            {
              "value": 1,
              "label": "加热"
            }
          ]
        }
      ],
      "sharedApparatus": [
        "AlcoholLamp",
        "Flame",
        "GlassVessel",
        "GlassTube",
        "RubberStopper",
        "ReagentBottle",
        "ChemStand",
        "TestTubeClamp",
        "LiquidFill",
        "SolidHeap",
        "ParticleCloud",
        "LabBench",
        "PorcelainBase",
        "BottleLabel",
        "LabelBadge",
        "ActionButton",
        "MetalBlock",
        "CylinderRod"
      ]
    },
    {
      "id": "65586d6e8ca4",
      "sceneId": "chem-golden-rain",
      "title": "碘化铅的溶解与冷却结晶",
      "subject": "chemistry",
      "subjectZh": "化学",
      "stage": "junior",
      "stageZh": "初中",
      "topic": "水、溶液与结晶",
      "path": "./experiments/chemistry/chem-golden-rain/index.js",
      "manifestPath": "./experiments/chemistry/chem-golden-rain/manifest.json",
      "defaults": {
        "mass": 0.2,
        "volume": 100,
        "cycle": 2
      },
      "fields": [
        {
          "key": "mass",
          "label": "混合后 PbI₂ 总当量",
          "min": 0.1,
          "max": 0.3,
          "step": 0.05,
          "unit": "g"
        },
        {
          "key": "volume",
          "label": "混合后液体总体积",
          "min": 100,
          "max": 200,
          "step": 50,
          "unit": "mL"
        },
        {
          "key": "cycle",
          "label": "观察过程",
          "min": 0,
          "max": 2,
          "step": 1,
          "unit": "",
          "options": [
            {
              "value": 0,
              "label": "冷水混合"
            },
            {
              "value": 1,
              "label": "加热溶解"
            },
            {
              "value": 2,
              "label": "加热后冷却"
            }
          ]
        }
      ],
      "sharedApparatus": [
        "GlassVessel",
        "GraduatedCylinder",
        "ReagentBottle",
        "LiquidFill",
        "SolidHeap",
        "ParticleCloud",
        "LabBench",
        "BottleLabel",
        "LabelBadge",
        "ActionButton",
        "MetalBlock",
        "CylinderRod"
      ]
    },
    {
      "id": "d59c9f48ca46",
      "sceneId": "chem-elements",
      "title": "比较原子与离子的组成",
      "subject": "chemistry",
      "subjectZh": "化学",
      "stage": "junior",
      "stageZh": "初中",
      "topic": "物质组成与微观结构",
      "path": "./experiments/chemistry/chem-elements/index.js",
      "manifestPath": "./experiments/chemistry/chem-elements/manifest.json",
      "defaults": {
        "species": 5,
        "view": 0
      },
      "fields": [
        {
          "key": "species",
          "label": "粒子选择",
          "min": 0,
          "max": 9,
          "step": 1,
          "unit": "",
          "options": [
            {
              "value": 0,
              "label": "H · 氢原子"
            },
            {
              "value": 1,
              "label": "H⁺ · 氢离子"
            },
            {
              "value": 2,
              "label": "C · 碳原子"
            },
            {
              "value": 3,
              "label": "O · 氧原子"
            },
            {
              "value": 4,
              "label": "O²⁻ · 氧离子"
            },
            {
              "value": 5,
              "label": "Na · 钠原子"
            },
            {
              "value": 6,
              "label": "Na⁺ · 钠离子"
            },
            {
              "value": 7,
              "label": "Cl · 氯原子"
            },
            {
              "value": 8,
              "label": "Cl⁻ · 氯离子"
            },
            {
              "value": 9,
              "label": "Ar · 氩原子"
            }
          ]
        },
        {
          "key": "view",
          "label": "观察层次",
          "min": 0,
          "max": 1,
          "step": 1,
          "unit": "",
          "options": [
            {
              "value": 0,
              "label": "核与电子层"
            },
            {
              "value": 1,
              "label": "聚焦原子核"
            }
          ]
        }
      ],
      "sharedApparatus": [
        "LabBench",
        "LabelBadge",
        "ActionButton",
        "MetalBlock",
        "CylinderRod"
      ]
    },
    {
      "id": "3d08f07ac6e4",
      "sceneId": "chem-snake",
      "title": "糖与碳酸氢钠受热后的炭化与膨松",
      "subject": "chemistry",
      "subjectZh": "化学",
      "stage": "junior",
      "stageZh": "初中",
      "topic": "燃烧与化学反应",
      "path": "./experiments/chemistry/chem-snake/index.js",
      "manifestPath": "./experiments/chemistry/chem-snake/manifest.json",
      "defaults": {
        "heat": 1,
        "sugar": 1,
        "bicarbonate": 1
      },
      "fields": [
        {
          "key": "heat",
          "label": "加热条件",
          "min": 0,
          "max": 1,
          "step": 1,
          "unit": "",
          "options": [
            {
              "value": 0,
              "label": "不加热"
            },
            {
              "value": 1,
              "label": "加热"
            }
          ]
        },
        {
          "key": "sugar",
          "label": "糖",
          "min": 0,
          "max": 1,
          "step": 1,
          "unit": "",
          "options": [
            {
              "value": 0,
              "label": "无"
            },
            {
              "value": 1,
              "label": "有"
            }
          ]
        },
        {
          "key": "bicarbonate",
          "label": "碳酸氢钠",
          "min": 0,
          "max": 1,
          "step": 1,
          "unit": "",
          "options": [
            {
              "value": 0,
              "label": "无"
            },
            {
              "value": 1,
              "label": "有"
            }
          ]
        }
      ],
      "sharedApparatus": [
        "Flame",
        "ReagentBottle",
        "SolidHeap",
        "LabBench",
        "BottleLabel",
        "LabelBadge",
        "ActionButton",
        "MetalBlock",
        "CylinderRod"
      ]
    },
    {
      "id": "c43376b8d8ac",
      "sceneId": "chem-air-oxygen",
      "title": "测定空气中氧气的含量",
      "subject": "chemistry",
      "subjectZh": "化学",
      "stage": "junior",
      "stageZh": "初中",
      "topic": "空气与气体",
      "path": "./experiments/chemistry/chem-air-oxygen/index.js",
      "manifestPath": "./experiments/chemistry/chem-air-oxygen/manifest.json",
      "defaults": {
        "volume": 500,
        "phosphorus": 0.2,
        "sealed": 1
      },
      "fields": [
        {
          "key": "volume",
          "label": "初始空气体积",
          "min": 300,
          "max": 600,
          "step": 100,
          "unit": "mL"
        },
        {
          "key": "phosphorus",
          "label": "红磷初始质量",
          "min": 0.05,
          "max": 0.3,
          "step": 0.05,
          "unit": "g"
        },
        {
          "key": "sealed",
          "label": "气密性",
          "min": 0,
          "max": 1,
          "step": 1,
          "unit": "",
          "options": [
            {
              "value": 0,
              "label": "漏气对照"
            },
            {
              "value": 1,
              "label": "密闭"
            }
          ]
        }
      ],
      "sharedApparatus": [
        "Flame",
        "GlassVessel",
        "GraduatedCylinder",
        "GlassTube",
        "RubberStopper",
        "LiquidFill",
        "SolidHeap",
        "ParticleCloud",
        "LabBench",
        "PorcelainBase",
        "LabelBadge",
        "ActionButton",
        "MetalBlock",
        "CylinderRod"
      ]
    },
    {
      "id": "a0b5e06076ee",
      "sceneId": "chem-fountain",
      "title": "氨气的溶解性与喷泉现象",
      "subject": "chemistry",
      "subjectZh": "化学",
      "stage": "junior",
      "stageZh": "初中",
      "topic": "空气与气体",
      "path": "./experiments/chemistry/chem-fountain/index.js",
      "manifestPath": "./experiments/chemistry/chem-fountain/manifest.json",
      "defaults": {
        "gas": 0,
        "sealed": 1,
        "trigger": 1,
        "indicator": 1
      },
      "fields": [
        {
          "key": "gas",
          "label": "瓶内气体",
          "min": 0,
          "max": 1,
          "step": 1,
          "unit": "",
          "options": [
            {
              "value": 0,
              "label": "氨气 NH₃"
            },
            {
              "value": 1,
              "label": "氮气 N₂ 对照"
            }
          ]
        },
        {
          "key": "sealed",
          "label": "装置气密性",
          "min": 0,
          "max": 1,
          "step": 1,
          "unit": "",
          "options": [
            {
              "value": 0,
              "label": "漏气"
            },
            {
              "value": 1,
              "label": "密闭"
            }
          ]
        },
        {
          "key": "trigger",
          "label": "起始水滴",
          "min": 0,
          "max": 1,
          "step": 1,
          "unit": "",
          "options": [
            {
              "value": 0,
              "label": "未注入"
            },
            {
              "value": 1,
              "label": "已注入"
            }
          ]
        },
        {
          "key": "indicator",
          "label": "水中酚酞",
          "min": 0,
          "max": 1,
          "step": 1,
          "unit": "",
          "options": [
            {
              "value": 0,
              "label": "无"
            },
            {
              "value": 1,
              "label": "有"
            }
          ]
        }
      ],
      "sharedApparatus": [
        "GlassVessel",
        "GasJar",
        "GlassTube",
        "RubberStopper",
        "ChemStand",
        "TestTubeClamp",
        "LiquidFill",
        "ParticleCloud",
        "LabBench",
        "LabelBadge",
        "ActionButton",
        "MetalBlock",
        "CylinderRod"
      ]
    },
    {
      "id": "fbfb41aa3461",
      "sceneId": "chem-water-smoke",
      "title": "水触发铝粉与碘的放热反应",
      "subject": "chemistry",
      "subjectZh": "化学",
      "stage": "junior",
      "stageZh": "初中",
      "topic": "燃烧与化学反应",
      "path": "./experiments/chemistry/chem-water-smoke/index.js",
      "manifestPath": "./experiments/chemistry/chem-water-smoke/manifest.json",
      "defaults": {
        "water": 1,
        "aluminium": 1,
        "iodine": 1
      },
      "fields": [
        {
          "key": "water",
          "label": "起始水滴",
          "min": 0,
          "max": 1,
          "step": 1,
          "unit": "",
          "options": [
            {
              "value": 0,
              "label": "不滴入"
            },
            {
              "value": 1,
              "label": "滴入"
            }
          ]
        },
        {
          "key": "aluminium",
          "label": "铝粉",
          "min": 0,
          "max": 1,
          "step": 1,
          "unit": "",
          "options": [
            {
              "value": 0,
              "label": "无"
            },
            {
              "value": 1,
              "label": "有"
            }
          ]
        },
        {
          "key": "iodine",
          "label": "碘",
          "min": 0,
          "max": 1,
          "step": 1,
          "unit": "",
          "options": [
            {
              "value": 0,
              "label": "无"
            },
            {
              "value": 1,
              "label": "有"
            }
          ]
        }
      ],
      "sharedApparatus": [
        "Flame",
        "GlassVessel",
        "DropperPipette",
        "ReagentBottle",
        "ChemStand",
        "TestTubeClamp",
        "WireGauzeRing",
        "SolidHeap",
        "GasDiffusionCloud",
        "LabBench",
        "BottleLabel",
        "LabelBadge",
        "ActionButton",
        "MetalBlock",
        "CylinderRod"
      ]
    },
    {
      "id": "624c70e5f152",
      "sceneId": "chem-co2",
      "title": "二氧化碳的实验室制取与性质",
      "subject": "chemistry",
      "subjectZh": "化学",
      "stage": "junior",
      "stageZh": "初中",
      "topic": "空气与气体",
      "path": "./experiments/chemistry/chem-co2/index.js",
      "manifestPath": "./experiments/chemistry/chem-co2/manifest.json",
      "defaults": {
        "mass": 0.5,
        "acid": 15,
        "route": 0
      },
      "fields": [
        {
          "key": "mass",
          "label": "CaCO₃ 初始质量",
          "min": 0.25,
          "max": 1,
          "step": 0.25,
          "unit": "g"
        },
        {
          "key": "acid",
          "label": "HCl 初始物质的量",
          "min": 5,
          "max": 25,
          "step": 5,
          "unit": "mmol"
        },
        {
          "key": "route",
          "label": "气体去向",
          "min": 0,
          "max": 1,
          "step": 1,
          "unit": "",
          "options": [
            {
              "value": 0,
              "label": "注射器收集"
            },
            {
              "value": 1,
              "label": "石灰水检验"
            }
          ]
        }
      ],
      "sharedApparatus": [
        "GlassVessel",
        "ConicalFlask",
        "GraduatedSyringe",
        "DropperPipette",
        "GlassTube",
        "RubberStopper",
        "LiquidFill",
        "ParticleCloud",
        "LabBench",
        "LabelBadge",
        "ActionButton",
        "MetalBlock",
        "CylinderRod"
      ]
    },
    {
      "id": "aba9caecc96a",
      "sceneId": "chem-copper-mass",
      "title": "铜与氧气反应前后质量的测定",
      "subject": "chemistry",
      "subjectZh": "化学",
      "stage": "junior",
      "stageZh": "初中",
      "topic": "燃烧与化学反应",
      "path": "./experiments/chemistry/chem-copper-mass/index.js",
      "manifestPath": "./experiments/chemistry/chem-copper-mass/manifest.json",
      "defaults": {
        "mass": 1,
        "oxygen": 200,
        "system": 0,
        "heat": 1
      },
      "fields": [
        {
          "key": "mass",
          "label": "铜初始质量",
          "min": 0.5,
          "max": 2,
          "step": 0.5,
          "unit": "g"
        },
        {
          "key": "system",
          "label": "体系边界",
          "min": 0,
          "max": 1,
          "step": 1,
          "unit": "",
          "options": [
            {
              "value": 0,
              "label": "开放空气"
            },
            {
              "value": 1,
              "label": "密闭纯氧"
            }
          ]
        },
        {
          "key": "oxygen",
          "label": "密闭时初始 O₂ 体积",
          "min": 25,
          "max": 400,
          "step": 25,
          "unit": "mL"
        },
        {
          "key": "heat",
          "label": "加热",
          "min": 0,
          "max": 1,
          "step": 1,
          "unit": "",
          "options": [
            {
              "value": 0,
              "label": "不加热"
            },
            {
              "value": 1,
              "label": "加热"
            }
          ]
        }
      ],
      "sharedApparatus": [
        "HotPlateHeater",
        "GlassVessel",
        "RubberStopper",
        "WireGauzeRing",
        "ElectronicBalance",
        "SolidHeap",
        "LabBench",
        "LabelBadge",
        "ActionButton",
        "MetalBlock",
        "CylinderRod"
      ]
    },
    {
      "id": "6c3d5b8de686",
      "sceneId": "chem-extinguisher",
      "title": "简易灭火器的设计与制作",
      "subject": "chemistry",
      "subjectZh": "化学",
      "stage": "junior",
      "stageZh": "初中",
      "topic": "燃烧与化学反应",
      "path": "./experiments/chemistry/chem-extinguisher/index.js",
      "manifestPath": "./experiments/chemistry/chem-extinguisher/manifest.json",
      "defaults": {
        "acid": 1,
        "bicarbonate": 1,
        "aim": 1
      },
      "fields": [
        {
          "key": "acid",
          "label": "醋酸溶液",
          "min": 0,
          "max": 1,
          "step": 1,
          "unit": "",
          "options": [
            {
              "value": 0,
              "label": "无"
            },
            {
              "value": 1,
              "label": "有"
            }
          ]
        },
        {
          "key": "bicarbonate",
          "label": "碳酸氢钠",
          "min": 0,
          "max": 1,
          "step": 1,
          "unit": "",
          "options": [
            {
              "value": 0,
              "label": "无"
            },
            {
              "value": 1,
              "label": "有"
            }
          ]
        },
        {
          "key": "aim",
          "label": "导向烛焰",
          "min": 0,
          "max": 1,
          "step": 1,
          "unit": "",
          "options": [
            {
              "value": 0,
              "label": "偏离"
            },
            {
              "value": 1,
              "label": "导向"
            }
          ]
        }
      ],
      "sharedApparatus": [
        "Flame",
        "ConicalFlask",
        "GlassTube",
        "RubberStopper",
        "ReagentBottle",
        "SolidHeap",
        "ParticleCloud",
        "LabBench",
        "BottleLabel",
        "LabelBadge",
        "ActionButton",
        "MetalBlock",
        "CylinderRod"
      ]
    },
    {
      "id": "2e66d9ae67ea",
      "sceneId": "chem-atomic-structure",
      "title": "原子的结构",
      "subject": "chemistry",
      "subjectZh": "化学",
      "stage": "junior",
      "stageZh": "初中",
      "topic": "物质组成与微观结构",
      "path": "./experiments/chemistry/chem-atomic-structure/index.js",
      "manifestPath": "./experiments/chemistry/chem-atomic-structure/manifest.json",
      "defaults": {
        "isotope": 2,
        "view": 0
      },
      "fields": [
        {
          "key": "isotope",
          "label": "选定同位素",
          "min": 0,
          "max": 6,
          "step": 1,
          "unit": "",
          "options": [
            {
              "value": 0,
              "label": "氢-1"
            },
            {
              "value": 1,
              "label": "氢-2"
            },
            {
              "value": 2,
              "label": "碳-12"
            },
            {
              "value": 3,
              "label": "碳-13"
            },
            {
              "value": 4,
              "label": "碳-14"
            },
            {
              "value": 5,
              "label": "氯-35"
            },
            {
              "value": 6,
              "label": "氯-37"
            }
          ]
        },
        {
          "key": "view",
          "label": "观察层次",
          "min": 0,
          "max": 2,
          "step": 1,
          "unit": "",
          "options": [
            {
              "value": 0,
              "label": "原子整体"
            },
            {
              "value": 1,
              "label": "核放大"
            },
            {
              "value": 2,
              "label": "核子拆分"
            }
          ]
        }
      ],
      "sharedApparatus": [
        "LabBench",
        "LabelBadge",
        "ActionButton",
        "MetalBlock",
        "CylinderRod"
      ]
    },
    {
      "id": "87df49012712",
      "sceneId": "chem-equation-balance",
      "title": "化学方程式的配平",
      "subject": "chemistry",
      "subjectZh": "化学",
      "stage": "junior",
      "stageZh": "初中",
      "topic": "燃烧与化学反应",
      "path": "./experiments/chemistry/chem-equation-balance/index.js",
      "manifestPath": "./experiments/chemistry/chem-equation-balance/manifest.json",
      "defaults": {
        "reaction": 0,
        "a": 1,
        "b": 1,
        "c": 1,
        "d": 1
      },
      "fields": [
        {
          "key": "reaction",
          "label": "反应选择",
          "min": 0,
          "max": 3,
          "step": 1,
          "unit": "",
          "options": [
            {
              "value": 0,
              "label": "甲烷燃烧"
            },
            {
              "value": 1,
              "label": "氧化铁还原"
            },
            {
              "value": 2,
              "label": "酸碱中和"
            },
            {
              "value": 3,
              "label": "锌与稀盐酸"
            }
          ]
        },
        {
          "key": "a",
          "label": "反应物 A 系数",
          "min": 1,
          "max": 6,
          "step": 1,
          "unit": ""
        },
        {
          "key": "b",
          "label": "反应物 B 系数",
          "min": 1,
          "max": 6,
          "step": 1,
          "unit": ""
        },
        {
          "key": "c",
          "label": "生成物 C 系数",
          "min": 1,
          "max": 6,
          "step": 1,
          "unit": ""
        },
        {
          "key": "d",
          "label": "生成物 D 系数",
          "min": 1,
          "max": 6,
          "step": 1,
          "unit": ""
        }
      ],
      "sharedApparatus": [
        "LabBench",
        "LabelBadge",
        "ActionButton",
        "MetalBlock",
        "CylinderRod",
        "MoleculeBallCluster"
      ]
    },
    {
      "id": "f47d9c515520",
      "sceneId": "chem-wax-melting",
      "title": "石蜡的熔化",
      "subject": "chemistry",
      "subjectZh": "化学",
      "stage": "junior",
      "stageZh": "初中",
      "topic": "实验操作与物态变化",
      "path": "./experiments/chemistry/chem-wax-melting/index.js",
      "manifestPath": "./experiments/chemistry/chem-wax-melting/manifest.json",
      "defaults": {
        "bath": 70,
        "heat": 1,
        "cycle": 0
      },
      "fields": [
        {
          "key": "bath",
          "label": "水浴设定温度",
          "min": 40,
          "max": 80,
          "step": 5,
          "unit": "°C"
        },
        {
          "key": "heat",
          "label": "加热",
          "min": 0,
          "max": 1,
          "step": 1,
          "unit": "",
          "options": [
            {
              "value": 0,
              "label": "不加热"
            },
            {
              "value": 1,
              "label": "加热"
            }
          ]
        },
        {
          "key": "cycle",
          "label": "过程",
          "min": 0,
          "max": 1,
          "step": 1,
          "unit": "",
          "options": [
            {
              "value": 0,
              "label": "加热观察"
            },
            {
              "value": 1,
              "label": "加热后冷却"
            }
          ]
        }
      ],
      "sharedApparatus": [
        "HotPlateHeater",
        "GlassVessel",
        "ChemStand",
        "TestTubeClamp",
        "LiquidFill",
        "LabBench",
        "LabelBadge",
        "ActionButton",
        "MetalBlock",
        "CylinderRod"
      ]
    },
    {
      "id": "a0f22abd8d47",
      "sceneId": "chem-lime-aging",
      "title": "氢氧化钙变质的探究",
      "subject": "chemistry",
      "subjectZh": "化学",
      "stage": "junior",
      "stageZh": "初中",
      "topic": "酸碱盐与离子检验",
      "path": "./experiments/chemistry/chem-lime-aging/index.js",
      "manifestPath": "./experiments/chemistry/chem-lime-aging/manifest.json",
      "defaults": {
        "mass": 0.2,
        "carbonation": 50,
        "acid": 1
      },
      "fields": [
        {
          "key": "mass",
          "label": "各份初始 Ca(OH)₂ 当量",
          "min": 0.1,
          "max": 0.3,
          "step": 0.1,
          "unit": "g"
        },
        {
          "key": "carbonation",
          "label": "待检样品预设碳酸化程度",
          "min": 0,
          "max": 100,
          "step": 25,
          "unit": "%"
        },
        {
          "key": "acid",
          "label": "足量稀盐酸",
          "min": 0,
          "max": 1,
          "step": 1,
          "unit": "",
          "options": [
            {
              "value": 0,
              "label": "不加"
            },
            {
              "value": 1,
              "label": "加入"
            }
          ]
        }
      ],
      "sharedApparatus": [
        "GlassVessel",
        "ConicalFlask",
        "GraduatedSyringe",
        "GlassTube",
        "RubberStopper",
        "SolidHeap",
        "ParticleCloud",
        "LabBench",
        "LabelBadge",
        "ActionButton",
        "MetalBlock",
        "CylinderRod"
      ]
    },
    {
      "id": "90848d933cf6",
      "sceneId": "chem-iodine-sublimation",
      "title": "观察碘的升华与凝华",
      "subject": "chemistry",
      "subjectZh": "化学",
      "stage": "junior",
      "stageZh": "初中",
      "topic": "实验操作与物态变化",
      "path": "./experiments/chemistry/chem-iodine-sublimation/index.js",
      "manifestPath": "./experiments/chemistry/chem-iodine-sublimation/manifest.json",
      "defaults": {
        "heat": 1,
        "cold": 1,
        "cycle": 0
      },
      "fields": [
        {
          "key": "heat",
          "label": "80°C 水浴",
          "min": 0,
          "max": 1,
          "step": 1,
          "unit": "",
          "options": [
            {
              "value": 0,
              "label": "不加热"
            },
            {
              "value": 1,
              "label": "加热"
            }
          ]
        },
        {
          "key": "cold",
          "label": "表面冷却",
          "min": 0,
          "max": 1,
          "step": 1,
          "unit": "",
          "options": [
            {
              "value": 0,
              "label": "无冰对照"
            },
            {
              "value": 1,
              "label": "冰冷面"
            }
          ]
        },
        {
          "key": "cycle",
          "label": "观察过程",
          "min": 0,
          "max": 1,
          "step": 1,
          "unit": "",
          "options": [
            {
              "value": 0,
              "label": "加热观察"
            },
            {
              "value": 1,
              "label": "加热后冷却"
            }
          ]
        }
      ],
      "sharedApparatus": [
        "HotPlateHeater",
        "GlassVessel",
        "SublimationDish",
        "LiquidFill",
        "SolidHeap",
        "GasDiffusionCloud",
        "LabBench",
        "LabelBadge",
        "ActionButton",
        "MetalBlock",
        "CylinderRod"
      ]
    },
    {
      "id": "a67616adb2e0",
      "sceneId": "chem-peroxide-co2",
      "title": "过氧化钠吸收二氧化碳并放出氧气",
      "subject": "chemistry",
      "subjectZh": "化学",
      "stage": "junior",
      "stageZh": "初中",
      "topic": "燃烧与化学反应",
      "path": "./experiments/chemistry/chem-peroxide-co2/index.js",
      "manifestPath": "./experiments/chemistry/chem-peroxide-co2/manifest.json",
      "defaults": {
        "mass": 0.5,
        "co2": 100,
        "flow": 1,
        "test": 1
      },
      "fields": [
        {
          "key": "mass",
          "label": "Na₂O₂ 初始质量",
          "min": 0.25,
          "max": 1,
          "step": 0.25,
          "unit": "g"
        },
        {
          "key": "co2",
          "label": "通入干燥 CO₂ 总量",
          "min": 25,
          "max": 200,
          "step": 25,
          "unit": "mL"
        },
        {
          "key": "flow",
          "label": "CO₂ 供气",
          "min": 0,
          "max": 1,
          "step": 1,
          "unit": "",
          "options": [
            {
              "value": 0,
              "label": "停止"
            },
            {
              "value": 1,
              "label": "通入"
            }
          ]
        },
        {
          "key": "test",
          "label": "完成后取样检验",
          "min": 0,
          "max": 1,
          "step": 1,
          "unit": "",
          "options": [
            {
              "value": 0,
              "label": "不检验"
            },
            {
              "value": 1,
              "label": "检验"
            }
          ]
        }
      ],
      "sharedApparatus": [
        "Flame",
        "GlassVessel",
        "GraduatedSyringe",
        "GlassTube",
        "RubberStopper",
        "ReagentBottle",
        "ChemStand",
        "TestTubeClamp",
        "SolidHeap",
        "LabBench",
        "PorcelainBase",
        "BottleLabel",
        "LabelBadge",
        "ActionButton",
        "MetalBlock",
        "CylinderRod"
      ]
    },
    {
      "id": "resistance-motion",
      "sceneId": "resistance-motion",
      "title": "阻力对物体运动的影响",
      "subject": "physics",
      "subjectZh": "物理",
      "stage": "junior",
      "stageZh": "初中",
      "topic": "运动与摩擦",
      "path": "./experiments/physics/resistance-motion/index.js",
      "manifestPath": "./experiments/physics/resistance-motion/manifest.json",
      "defaults": {
        "speed": 60,
        "coefficient": 0.1,
        "mass": 400
      },
      "fields": [
        {
          "key": "speed",
          "label": "释放初速度",
          "min": 30,
          "max": 80,
          "step": 10,
          "unit": "cm/s"
        },
        {
          "key": "coefficient",
          "label": "阻力条件",
          "min": 0,
          "max": 0.2,
          "step": 0.05,
          "unit": "",
          "options": [
            {
              "value": 0,
              "label": "理想无阻力"
            },
            {
              "value": 0.05,
              "label": "较小阻力 c=0.05"
            },
            {
              "value": 0.1,
              "label": "中等阻力 c=0.10"
            },
            {
              "value": 0.2,
              "label": "较大阻力 c=0.20"
            }
          ]
        },
        {
          "key": "mass",
          "label": "小车总质量",
          "min": 200,
          "max": 800,
          "step": 100,
          "unit": "g"
        }
      ],
      "sharedApparatus": [
        "ScaleRuler",
        "BrassWeight",
        "WheeledCart",
        "LabBench",
        "LabelBadge",
        "ActionButton",
        "LineArrow2D",
        "MetalBlock",
        "CylinderRod",
        "Polyline3D"
      ]
    },
    {
      "id": "maxwell-wheel",
      "sceneId": "maxwell-wheel",
      "title": "滚摆",
      "subject": "physics",
      "subjectZh": "物理",
      "stage": "junior",
      "stageZh": "初中",
      "topic": "简单机械与机械能",
      "path": "./experiments/physics/maxwell-wheel/index.js",
      "manifestPath": "./experiments/physics/maxwell-wheel/manifest.json",
      "defaults": {
        "mass": 500,
        "radius": 8,
        "axle": 6,
        "drop": 35
      },
      "fields": [
        {
          "key": "mass",
          "label": "飞轮质量",
          "min": 300,
          "max": 900,
          "step": 100,
          "unit": "g"
        },
        {
          "key": "radius",
          "label": "飞轮半径 R",
          "min": 6,
          "max": 10,
          "step": 1,
          "unit": "cm"
        },
        {
          "key": "axle",
          "label": "绕线轴半径 r",
          "min": 4,
          "max": 8,
          "step": 1,
          "unit": "mm"
        },
        {
          "key": "drop",
          "label": "下降行程",
          "min": 20,
          "max": 45,
          "step": 5,
          "unit": "cm"
        }
      ],
      "sharedApparatus": [
        "ScaleRuler",
        "LabBench",
        "LabelBadge",
        "ActionButton",
        "LineArrow2D",
        "MetalBlock",
        "CylinderRod",
        "Polyline3D",
        "MaxwellFlywheel"
      ]
    },
    {
      "id": "galileo-incline",
      "sceneId": "galileo-incline",
      "title": "伽利略理想斜面实验",
      "subject": "physics",
      "subjectZh": "物理",
      "stage": "junior",
      "stageZh": "初中",
      "topic": "运动与摩擦",
      "path": "./experiments/physics/galileo-incline/index.js",
      "manifestPath": "./experiments/physics/galileo-incline/manifest.json",
      "defaults": {
        "height": 12,
        "angle": 20,
        "mass": 50
      },
      "fields": [
        {
          "key": "height",
          "label": "球心释放高度",
          "min": 8,
          "max": 16,
          "step": 1,
          "unit": "cm"
        },
        {
          "key": "angle",
          "label": "右侧斜面倾角",
          "min": 0,
          "max": 30,
          "step": 10,
          "unit": "",
          "options": [
            {
              "value": 30,
              "label": "30°"
            },
            {
              "value": 20,
              "label": "20°"
            },
            {
              "value": 10,
              "label": "10°"
            },
            {
              "value": 0,
              "label": "水平 0°"
            }
          ]
        },
        {
          "key": "mass",
          "label": "滚动球质量",
          "min": 30,
          "max": 100,
          "step": 10,
          "unit": "g"
        }
      ],
      "sharedApparatus": [
        "ScaleRuler",
        "LabBench",
        "LabelBadge",
        "ActionButton",
        "MetalBlock",
        "CylinderRod",
        "Polyline3D",
        "GalileoRamp"
      ]
    },
    {
      "id": "inertia-card",
      "sceneId": "inertia-card",
      "title": "抽卡片观察硬币的惯性",
      "subject": "physics",
      "subjectZh": "物理",
      "stage": "junior",
      "stageZh": "初中",
      "topic": "运动与摩擦",
      "path": "./experiments/physics/inertia-card/index.js",
      "manifestPath": "./experiments/physics/inertia-card/manifest.json",
      "defaults": {
        "speed": 1.5,
        "coefficient": 0.2,
        "mass": 10,
        "height": 12
      },
      "fields": [
        {
          "key": "speed",
          "label": "抽卡速度",
          "min": 0.2,
          "max": 2,
          "step": 0.1,
          "unit": "",
          "options": [
            {
              "value": 0.2,
              "label": "慢抽 0.2 m/s"
            },
            {
              "value": 1.5,
              "label": "快抽 1.5 m/s"
            },
            {
              "value": 2,
              "label": "快抽 2.0 m/s"
            }
          ]
        },
        {
          "key": "coefficient",
          "label": "币与卡摩擦因数",
          "min": 0.1,
          "max": 0.3,
          "step": 0.05,
          "unit": ""
        },
        {
          "key": "mass",
          "label": "硬币质量",
          "min": 5,
          "max": 20,
          "step": 5,
          "unit": "g"
        },
        {
          "key": "height",
          "label": "杯内沿高度",
          "min": 10,
          "max": 16,
          "step": 1,
          "unit": "cm"
        }
      ],
      "sharedApparatus": [
        "ScaleRuler",
        "LabBench",
        "LabelBadge",
        "ActionButton",
        "LineArrow2D",
        "MetalBlock",
        "CylinderRod",
        "Polyline3D"
      ]
    },
    {
      "id": "inertia-cart",
      "sceneId": "inertia-cart",
      "title": "小车制动时载荷的惯性",
      "subject": "physics",
      "subjectZh": "物理",
      "stage": "junior",
      "stageZh": "初中",
      "topic": "运动与摩擦",
      "path": "./experiments/physics/inertia-cart/index.js",
      "manifestPath": "./experiments/physics/inertia-cart/manifest.json",
      "defaults": {
        "speed": 60,
        "brake": 150,
        "coefficient": 0.15,
        "mass": 200,
        "strapped": 0
      },
      "fields": [
        {
          "key": "speed",
          "label": "小车初速度",
          "min": 30,
          "max": 70,
          "step": 10,
          "unit": "cm/s"
        },
        {
          "key": "brake",
          "label": "小车制动用时",
          "min": 100,
          "max": 400,
          "step": 50,
          "unit": "ms"
        },
        {
          "key": "coefficient",
          "label": "载荷与车面摩擦因数",
          "min": 0.1,
          "max": 0.3,
          "step": 0.05,
          "unit": ""
        },
        {
          "key": "mass",
          "label": "载荷质量",
          "min": 100,
          "max": 400,
          "step": 100,
          "unit": "g"
        },
        {
          "key": "strapped",
          "label": "载荷状态",
          "min": 0,
          "max": 1,
          "step": 1,
          "unit": "",
          "options": [
            {
              "value": 0,
              "label": "自由放置"
            },
            {
              "value": 1,
              "label": "固定带约束"
            }
          ]
        }
      ],
      "sharedApparatus": [
        "ScaleRuler",
        "WheeledCart",
        "LabBench",
        "LabelBadge",
        "ActionButton",
        "MetalBlock",
        "CylinderRod",
        "Polyline3D"
      ]
    },
    {
      "id": "friction-measure",
      "sceneId": "friction-measure",
      "title": "测量滑动摩擦力",
      "subject": "physics",
      "subjectZh": "物理",
      "stage": "junior",
      "stageZh": "初中",
      "topic": "运动与摩擦",
      "path": "./experiments/physics/friction-measure/index.js",
      "manifestPath": "./experiments/physics/friction-measure/manifest.json",
      "defaults": {
        "mass": 500,
        "mu": 0.3,
        "distance": 20
      },
      "fields": [
        {
          "key": "mass",
          "label": "木盒与配重总质量",
          "min": 200,
          "max": 1000,
          "step": 100,
          "unit": "g"
        },
        {
          "key": "mu",
          "label": "滑动摩擦系数（给定）",
          "min": 0.15,
          "max": 0.5,
          "step": 0.01,
          "unit": ""
        },
        {
          "key": "distance",
          "label": "向右牵引取样行程",
          "min": 0,
          "max": 40,
          "step": 1,
          "unit": "cm"
        }
      ],
      "sharedApparatus": [
        "SpringDynamometer",
        "DynamometerHook",
        "ScaleRuler",
        "MetricRailScale",
        "BrassWeight",
        "StackedWeight",
        "LabBench",
        "BenchPad",
        "LabelBadge",
        "ActionButton",
        "LineArrow2D",
        "MetalBlock",
        "BoxBlock",
        "CylinderRod",
        "Polyline3D"
      ]
    },
    {
      "id": "friction-board",
      "sceneId": "friction-board",
      "title": "抽动木板测量滑动摩擦力",
      "subject": "physics",
      "subjectZh": "物理",
      "stage": "junior",
      "stageZh": "初中",
      "topic": "运动与摩擦",
      "path": "./experiments/physics/friction-board/index.js",
      "manifestPath": "./experiments/physics/friction-board/manifest.json",
      "defaults": {
        "mass": 500,
        "mu": 0.3,
        "distance": 20
      },
      "fields": [
        {
          "key": "mass",
          "label": "固定木盒与配重总质量",
          "min": 200,
          "max": 1000,
          "step": 100,
          "unit": "g"
        },
        {
          "key": "mu",
          "label": "木盒—板 μk（给定）",
          "min": 0.15,
          "max": 0.5,
          "step": 0.01,
          "unit": ""
        },
        {
          "key": "distance",
          "label": "木板向右取样行程",
          "min": 0,
          "max": 40,
          "step": 1,
          "unit": "cm"
        }
      ],
      "sharedApparatus": [
        "SpringDynamometer",
        "DynamometerHook",
        "ScaleRuler",
        "MetricRailScale",
        "BrassWeight",
        "StackedWeight",
        "LabBench",
        "BenchPad",
        "LabelBadge",
        "ActionButton",
        "LineArrow2D",
        "MetalBlock",
        "BoxBlock",
        "CylinderRod",
        "Polyline3D"
      ]
    },
    {
      "id": "friction-stack",
      "sceneId": "friction-stack",
      "title": "比较上下两个接触面的滑动摩擦力",
      "subject": "physics",
      "subjectZh": "物理",
      "stage": "junior",
      "stageZh": "初中",
      "topic": "运动与摩擦",
      "path": "./experiments/physics/friction-stack/index.js",
      "manifestPath": "./experiments/physics/friction-stack/manifest.json",
      "defaults": {
        "topMass": 400,
        "bottomMass": 600,
        "topMu": 0.25,
        "baseMu": 0.2,
        "distance": 10
      },
      "fields": [
        {
          "key": "topMass",
          "label": "上木盒及配重",
          "min": 200,
          "max": 600,
          "step": 100,
          "unit": "g"
        },
        {
          "key": "bottomMass",
          "label": "下空心滑座及配重",
          "min": 300,
          "max": 1000,
          "step": 100,
          "unit": "g"
        },
        {
          "key": "topMu",
          "label": "上界面 μk（给定）",
          "min": 0.1,
          "max": 0.5,
          "step": 0.01,
          "unit": ""
        },
        {
          "key": "baseMu",
          "label": "底界面 μk（给定）",
          "min": 0.1,
          "max": 0.5,
          "step": 0.01,
          "unit": ""
        },
        {
          "key": "distance",
          "label": "下滑座向右行程",
          "min": 0,
          "max": 20,
          "step": 1,
          "unit": "cm"
        }
      ],
      "sharedApparatus": [
        "SpringDynamometer",
        "DynamometerHook",
        "ScaleRuler",
        "MetricRailScale",
        "BrassWeight",
        "StackedWeight",
        "LabBench",
        "BenchPad",
        "LabelBadge",
        "ActionButton",
        "LineArrow2D",
        "MetalBlock",
        "BoxBlock",
        "CylinderRod",
        "Polyline3D"
      ]
    },
    {
      "id": "rolling-friction",
      "sceneId": "rolling-friction",
      "title": "滑动摩擦力与滚动摩擦力的比较",
      "subject": "physics",
      "subjectZh": "物理",
      "stage": "junior",
      "stageZh": "初中",
      "topic": "运动与摩擦",
      "path": "./experiments/physics/rolling-friction/index.js",
      "manifestPath": "./experiments/physics/rolling-friction/manifest.json",
      "defaults": {
        "mass": 1000,
        "mu": 0.3,
        "crr": 0.02,
        "distance": 20
      },
      "fields": [
        {
          "key": "mass",
          "label": "每辆车含配重总质量",
          "min": 500,
          "max": 1500,
          "step": 100,
          "unit": "g"
        },
        {
          "key": "mu",
          "label": "锁轮滑动 μk（给定）",
          "min": 0.15,
          "max": 0.6,
          "step": 0.01,
          "unit": ""
        },
        {
          "key": "crr",
          "label": "滚阻系数 Crr（给定）",
          "min": 0.005,
          "max": 0.05,
          "step": 0.001,
          "unit": ""
        },
        {
          "key": "distance",
          "label": "共同前进行程",
          "min": 0,
          "max": 40,
          "step": 1,
          "unit": "cm"
        }
      ],
      "sharedApparatus": [
        "SpringDynamometer",
        "DynamometerHook",
        "ScaleRuler",
        "MetricRailScale",
        "BrassWeight",
        "StackedWeight",
        "LabBench",
        "BenchPad",
        "LabelBadge",
        "ActionButton",
        "MetalBlock",
        "BoxBlock",
        "CylinderRod",
        "Polyline3D"
      ]
    },
    {
      "id": "action-reaction",
      "sceneId": "action-reaction",
      "title": "力的作用是相互的",
      "subject": "physics",
      "subjectZh": "物理",
      "stage": "junior",
      "stageZh": "初中",
      "topic": "质量、弹力与平衡",
      "path": "./experiments/physics/action-reaction/index.js",
      "manifestPath": "./experiments/physics/action-reaction/manifest.json",
      "defaults": {
        "tension": 4,
        "rangeB": 10,
        "position": 0
      },
      "fields": [
        {
          "key": "tension",
          "label": "两端保持拉伸的张力",
          "min": 0,
          "max": 10,
          "step": 0.1,
          "unit": "N"
        },
        {
          "key": "rangeB",
          "label": "B 测力计量程",
          "min": 10,
          "max": 20,
          "step": 10,
          "unit": "N",
          "options": [
            {
              "value": 10,
              "label": "0–10 N"
            },
            {
              "value": 20,
              "label": "0–20 N"
            }
          ]
        },
        {
          "key": "position",
          "label": "共同连接位置",
          "min": -15,
          "max": 15,
          "step": 1,
          "unit": "cm"
        }
      ],
      "sharedApparatus": [
        "SpringDynamometer",
        "DynamometerHook",
        "ScaleRuler",
        "LabBench",
        "LabelBadge",
        "ActionButton",
        "LineArrow2D",
        "MetalBlock",
        "BoxBlock",
        "CylinderRod",
        "Polyline3D"
      ]
    },
    {
      "id": "pulley-work",
      "sceneId": "pulley-work",
      "title": "研究使用动滑轮是否省功",
      "subject": "physics",
      "subjectZh": "物理",
      "stage": "junior",
      "stageZh": "初中",
      "topic": "简单机械与机械能",
      "path": "./experiments/physics/pulley-work/index.js",
      "manifestPath": "./experiments/physics/pulley-work/manifest.json",
      "defaults": {
        "mass": 500,
        "pulleyMass": 0,
        "resistance": 0,
        "height": 20
      },
      "fields": [
        {
          "key": "mass",
          "label": "两组负载质量",
          "min": 200,
          "max": 1000,
          "step": 100,
          "unit": "g"
        },
        {
          "key": "pulleyMass",
          "label": "动轮与随动架质量",
          "min": 0,
          "max": 200,
          "step": 50,
          "unit": "g"
        },
        {
          "key": "resistance",
          "label": "轴摩擦等效绳差 ΔT",
          "min": 0,
          "max": 0.8,
          "step": 0.1,
          "unit": "N"
        },
        {
          "key": "height",
          "label": "共同提升高度",
          "min": 0,
          "max": 30,
          "step": 1,
          "unit": "cm"
        }
      ],
      "sharedApparatus": [
        "SpringDynamometer",
        "ScaleRuler",
        "BrassWeight",
        "RetortStand",
        "LabBench",
        "LabelBadge",
        "ActionButton",
        "MetalBlock",
        "BoxBlock",
        "CylinderRod",
        "Polyline3D"
      ]
    },
    {
      "id": "prism-pressure",
      "sceneId": "prism-pressure",
      "title": "均匀方柱的自重压强",
      "subject": "physics",
      "subjectZh": "物理",
      "stage": "junior",
      "stageZh": "初中",
      "topic": "压强与浮力",
      "path": "./experiments/physics/prism-pressure/index.js",
      "manifestPath": "./experiments/physics/prism-pressure/manifest.json",
      "defaults": {
        "density": 2000,
        "area": 100,
        "height": 20
      },
      "fields": [
        {
          "key": "density",
          "label": "均匀材料密度",
          "min": 800,
          "max": 4000,
          "step": 100,
          "unit": "kg/m³"
        },
        {
          "key": "area",
          "label": "水平底面积",
          "min": 40,
          "max": 160,
          "step": 10,
          "unit": "cm²"
        },
        {
          "key": "height",
          "label": "竖直高度",
          "min": 10,
          "max": 30,
          "step": 1,
          "unit": "cm"
        }
      ],
      "sharedApparatus": [
        "ScaleRuler",
        "LabBench",
        "SpecimenNamePlate",
        "LabelBadge",
        "ActionButton",
        "MetalBlock",
        "CylinderRod",
        "Polyline3D"
      ]
    },
    {
      "id": "stacked-pressure",
      "sceneId": "stacked-pressure",
      "title": "叠放物体在不同接触面上的压强",
      "subject": "physics",
      "subjectZh": "物理",
      "stage": "junior",
      "stageZh": "初中",
      "topic": "压强与浮力",
      "path": "./experiments/physics/stacked-pressure/index.js",
      "manifestPath": "./experiments/physics/stacked-pressure/manifest.json",
      "defaults": {
        "densityA": 2000,
        "areaA": 150,
        "heightA": 10,
        "densityB": 4000,
        "areaB": 50,
        "heightB": 8,
        "stacked": 1
      },
      "fields": [
        {
          "key": "densityA",
          "label": "下块密度",
          "min": 800,
          "max": 3000,
          "step": 100,
          "unit": "kg/m³"
        },
        {
          "key": "areaA",
          "label": "下块底面积",
          "min": 100,
          "max": 225,
          "step": 25,
          "unit": "cm²"
        },
        {
          "key": "heightA",
          "label": "下块高度",
          "min": 6,
          "max": 12,
          "step": 1,
          "unit": "cm"
        },
        {
          "key": "densityB",
          "label": "上块密度",
          "min": 800,
          "max": 5000,
          "step": 100,
          "unit": "kg/m³"
        },
        {
          "key": "areaB",
          "label": "上块底面积",
          "min": 25,
          "max": 100,
          "step": 25,
          "unit": "cm²"
        },
        {
          "key": "heightB",
          "label": "上块高度",
          "min": 4,
          "max": 10,
          "step": 1,
          "unit": "cm"
        },
        {
          "key": "stacked",
          "label": "上块位置",
          "min": 0,
          "max": 1,
          "step": 1,
          "unit": "",
          "options": [
            {
              "value": 0,
              "label": "独立托盘"
            },
            {
              "value": 1,
              "label": "叠在下块上"
            }
          ]
        }
      ],
      "sharedApparatus": [
        "LabBench",
        "SpecimenNamePlate",
        "LabelBadge",
        "ActionButton",
        "MetalBlock",
        "CylinderRod",
        "Polyline3D"
      ]
    },
    {
      "id": "equal-force-cut",
      "sceneId": "equal-force-cut",
      "title": "相同初始压力下的柱体切割对照",
      "subject": "physics",
      "subjectZh": "物理",
      "stage": "junior",
      "stageZh": "初中",
      "topic": "压强与浮力",
      "path": "./experiments/physics/equal-force-cut/index.js",
      "manifestPath": "./experiments/physics/equal-force-cut/manifest.json",
      "defaults": {
        "areaA": 80,
        "areaB": 160,
        "heightA": 20,
        "heightB": 30,
        "cut": 0,
        "mass": 1
      },
      "fields": [
        {
          "key": "mass",
          "label": "共同初始质量",
          "min": 0.6,
          "max": 2,
          "step": 0.1,
          "unit": "kg"
        },
        {
          "key": "areaA",
          "label": "甲底面积",
          "min": 60,
          "max": 120,
          "step": 10,
          "unit": "cm²"
        },
        {
          "key": "areaB",
          "label": "乙底面积",
          "min": 120,
          "max": 180,
          "step": 10,
          "unit": "cm²"
        },
        {
          "key": "heightA",
          "label": "甲原高",
          "min": 12,
          "max": 24,
          "step": 1,
          "unit": "cm"
        },
        {
          "key": "heightB",
          "label": "乙原高",
          "min": 18,
          "max": 30,
          "step": 1,
          "unit": "cm"
        },
        {
          "key": "cut",
          "label": "切除厚度 / 较矮柱原高",
          "min": 0,
          "max": 80,
          "step": 1,
          "unit": "%"
        }
      ],
      "sharedApparatus": [
        "ScaleRuler",
        "LabBench",
        "SpecimenNamePlate",
        "LabelBadge",
        "ActionButton",
        "MetalBlock",
        "CylinderRod",
        "Polyline3D"
      ]
    },
    {
      "id": "equal-pressure-cut",
      "sceneId": "equal-pressure-cut",
      "title": "相同初始压强下的柱体切割对照",
      "subject": "physics",
      "subjectZh": "物理",
      "stage": "junior",
      "stageZh": "初中",
      "topic": "压强与浮力",
      "path": "./experiments/physics/equal-pressure-cut/index.js",
      "manifestPath": "./experiments/physics/equal-pressure-cut/manifest.json",
      "defaults": {
        "areaA": 80,
        "areaB": 160,
        "heightA": 20,
        "heightB": 30,
        "cut": 0,
        "initialPressure": 2000
      },
      "fields": [
        {
          "key": "initialPressure",
          "label": "共同初始压强",
          "min": 1000,
          "max": 5000,
          "step": 250,
          "unit": "Pa"
        },
        {
          "key": "areaA",
          "label": "甲底面积",
          "min": 60,
          "max": 120,
          "step": 10,
          "unit": "cm²"
        },
        {
          "key": "areaB",
          "label": "乙底面积",
          "min": 120,
          "max": 180,
          "step": 10,
          "unit": "cm²"
        },
        {
          "key": "heightA",
          "label": "甲原高",
          "min": 12,
          "max": 24,
          "step": 1,
          "unit": "cm"
        },
        {
          "key": "heightB",
          "label": "乙原高",
          "min": 18,
          "max": 30,
          "step": 1,
          "unit": "cm"
        },
        {
          "key": "cut",
          "label": "切除厚度 / 较矮柱原高",
          "min": 0,
          "max": 80,
          "step": 1,
          "unit": "%"
        }
      ],
      "sharedApparatus": [
        "ScaleRuler",
        "LabBench",
        "SpecimenNamePlate",
        "LabelBadge",
        "ActionButton",
        "MetalBlock",
        "CylinderRod",
        "Polyline3D"
      ]
    },
    {
      "id": "liquid-pressure-demo",
      "sceneId": "liquid-pressure-demo",
      "title": "液面下不同深度的出水速度与射程",
      "subject": "physics",
      "subjectZh": "物理",
      "stage": "junior",
      "stageZh": "初中",
      "topic": "压强与浮力",
      "path": "./experiments/physics/liquid-pressure-demo/index.js",
      "manifestPath": "./experiments/physics/liquid-pressure-demo/manifest.json",
      "defaults": {
        "level": 40,
        "middle": 20,
        "density": 1000,
        "mode": 0
      },
      "fields": [
        {
          "key": "level",
          "label": "自由液面高于接水面",
          "min": 32,
          "max": 50,
          "step": 1,
          "unit": "cm"
        },
        {
          "key": "middle",
          "label": "中孔高于接水面",
          "min": 15,
          "max": 25,
          "step": 1,
          "unit": "cm"
        },
        {
          "key": "density",
          "label": "液体密度",
          "min": 800,
          "max": 1200,
          "step": 100,
          "unit": "kg/m³"
        },
        {
          "key": "mode",
          "label": "开放的小孔",
          "min": 0,
          "max": 3,
          "step": 1,
          "unit": "",
          "options": [
            {
              "value": 0,
              "label": "三个孔都开放"
            },
            {
              "value": 1,
              "label": "只开低孔"
            },
            {
              "value": 2,
              "label": "只开中孔"
            },
            {
              "value": 3,
              "label": "只开高孔"
            }
          ]
        }
      ],
      "sharedApparatus": [
        "ScaleRuler",
        "LabBench",
        "LabelBadge",
        "ActionButton",
        "MetalBlock",
        "CylinderRod",
        "Polyline3D",
        "PerforatedPressureColumn"
      ]
    },
    {
      "id": "shaped-vessels",
      "sceneId": "shaped-vessels",
      "title": "同液同深时不同杯形的底部压强",
      "subject": "physics",
      "subjectZh": "物理",
      "stage": "junior",
      "stageZh": "初中",
      "topic": "压强与浮力",
      "path": "./experiments/physics/shaped-vessels/index.js",
      "manifestPath": "./experiments/physics/shaped-vessels/manifest.json",
      "defaults": {
        "area": 100,
        "level": 20,
        "density": 1000,
        "flare": 40
      },
      "fields": [
        {
          "key": "area",
          "label": "三杯共同底面积",
          "min": 60,
          "max": 120,
          "step": 10,
          "unit": "cm²"
        },
        {
          "key": "level",
          "label": "共同液高",
          "min": 10,
          "max": 25,
          "step": 1,
          "unit": "cm"
        },
        {
          "key": "density",
          "label": "共同液体密度",
          "min": 800,
          "max": 1200,
          "step": 100,
          "unit": "kg/m³"
        },
        {
          "key": "flare",
          "label": "杯口半径收放比例",
          "min": 20,
          "max": 60,
          "step": 10,
          "unit": "%"
        }
      ],
      "sharedApparatus": [
        "ScaleRuler",
        "LabBench",
        "SpecimenNamePlate",
        "LabelBadge",
        "ActionButton",
        "LineArrow2D",
        "MetalBlock",
        "CylinderRod",
        "Polyline3D"
      ]
    },
    {
      "id": "household-current",
      "sceneId": "household-current",
      "title": "家庭电路中电流过大的原因",
      "subject": "physics",
      "subjectZh": "物理",
      "stage": "junior",
      "stageZh": "初中",
      "topic": "电路与磁场",
      "path": "./experiments/physics/household-current/index.js",
      "manifestPath": "./experiments/physics/household-current/manifest.json",
      "defaults": {
        "heater": 0,
        "kettle": 1,
        "light": 1,
        "fan": 0,
        "short": 0,
        "breaker": 1
      },
      "fields": [
        {
          "key": "heater",
          "label": "电热器 · 2200 W",
          "min": 0,
          "max": 1,
          "step": 1,
          "unit": "",
          "options": [
            {
              "label": "关闭",
              "value": 0
            },
            {
              "label": "开启",
              "value": 1
            }
          ]
        },
        {
          "key": "kettle",
          "label": "电水壶 · 1800 W",
          "min": 0,
          "max": 1,
          "step": 1,
          "unit": "",
          "options": [
            {
              "label": "关闭",
              "value": 0
            },
            {
              "label": "开启",
              "value": 1
            }
          ]
        },
        {
          "key": "light",
          "label": "照明 · 100 W",
          "min": 0,
          "max": 1,
          "step": 1,
          "unit": "",
          "options": [
            {
              "label": "关闭",
              "value": 0
            },
            {
              "label": "开启",
              "value": 1
            }
          ]
        },
        {
          "key": "fan",
          "label": "风扇 · 200 W",
          "min": 0,
          "max": 1,
          "step": 1,
          "unit": "",
          "options": [
            {
              "label": "关闭",
              "value": 0
            },
            {
              "label": "开启",
              "value": 1
            }
          ]
        },
        {
          "key": "short",
          "label": "故障支路",
          "min": 0,
          "max": 1,
          "step": 1,
          "unit": "",
          "options": [
            {
              "label": "无短接",
              "value": 0
            },
            {
              "label": "低阻短接",
              "value": 1
            }
          ]
        },
        {
          "key": "breaker",
          "label": "总开关",
          "min": 0,
          "max": 2,
          "step": 1,
          "unit": "",
          "options": [
            {
              "label": "手动断开",
              "value": 0
            },
            {
              "label": "试合闸",
              "value": 1
            },
            {
              "label": "保护断开",
              "value": 2
            }
          ]
        }
      ],
      "sharedApparatus": [
        "LabBench",
        "LabelBadge",
        "ActionButton",
        "MetalBlock",
        "BoxBlock",
        "CylinderRod",
        "Polyline3D",
        "ElectricHeater",
        "ElectricKettle",
        "DeskLamp",
        "ElectricFan",
        "WallSocketUnit"
      ]
    },
    {
      "id": "elastic-contact",
      "sceneId": "elastic-contact",
      "title": "小球与墙面、地面接触时的弹力",
      "subject": "physics",
      "subjectZh": "物理",
      "stage": "junior",
      "stageZh": "初中",
      "topic": "质量、弹力与平衡",
      "path": "./experiments/physics/elastic-contact/index.js",
      "manifestPath": "./experiments/physics/elastic-contact/manifest.json",
      "defaults": {
        "mass": 500,
        "offset": 0
      },
      "fields": [
        {
          "key": "mass",
          "label": "球的质量",
          "min": 100,
          "max": 1000,
          "step": 50,
          "unit": "g"
        },
        {
          "key": "offset",
          "label": "未变形球面到墙（负值为压缩）",
          "min": -10,
          "max": 20,
          "step": 1,
          "unit": "mm"
        }
      ],
      "sharedApparatus": [
        "LabBench",
        "LabelBadge",
        "ActionButton",
        "MetalBlock",
        "CylinderRod",
        "Polyline3D"
      ]
    },
    {
      "id": "elastic-incline",
      "sceneId": "elastic-incline",
      "title": "斜面与顶板对小球的弹力",
      "subject": "physics",
      "subjectZh": "物理",
      "stage": "junior",
      "stageZh": "初中",
      "topic": "质量、弹力与平衡",
      "path": "./experiments/physics/elastic-incline/index.js",
      "manifestPath": "./experiments/physics/elastic-incline/manifest.json",
      "defaults": {
        "mass": 500,
        "angle": 30,
        "offset": 0
      },
      "fields": [
        {
          "key": "mass",
          "label": "球的质量",
          "min": 100,
          "max": 1000,
          "step": 50,
          "unit": "g"
        },
        {
          "key": "angle",
          "label": "斜面倾角",
          "min": 15,
          "max": 45,
          "step": 1,
          "unit": "°"
        },
        {
          "key": "offset",
          "label": "顶板相对未变形球顶（负值压缩）",
          "min": -6,
          "max": 20,
          "step": 1,
          "unit": "mm"
        }
      ],
      "sharedApparatus": [
        "LabBench",
        "LabelBadge",
        "ActionButton",
        "MetalBlock",
        "BoxBlock",
        "CylinderRod",
        "Polyline3D"
      ]
    },
    {
      "id": "mirror-3d",
      "sceneId": "mirror-3d",
      "title": "平面镜虚像的可见范围与观察位置",
      "subject": "physics",
      "subjectZh": "物理",
      "stage": "junior",
      "stageZh": "初中",
      "topic": "光与成像",
      "path": "./experiments/physics/mirror-3d/index.js",
      "manifestPath": "./experiments/physics/mirror-3d/manifest.json",
      "defaults": {
        "distance": 35,
        "objectZ": 0,
        "eyeDistance": 55,
        "eyeZ": 40,
        "eyeHeight": 40,
        "mirrorWidth": 40
      },
      "fields": [
        {
          "key": "distance",
          "label": "物体中心距镜面",
          "min": 20,
          "max": 40,
          "step": 1,
          "unit": "cm"
        },
        {
          "key": "objectZ",
          "label": "物体横向位置",
          "min": -20,
          "max": 20,
          "step": 1,
          "unit": "cm"
        },
        {
          "key": "eyeDistance",
          "label": "眼位距镜面",
          "min": 50,
          "max": 80,
          "step": 1,
          "unit": "cm"
        },
        {
          "key": "eyeZ",
          "label": "眼位横向位置",
          "min": -80,
          "max": 80,
          "step": 1,
          "unit": "cm"
        },
        {
          "key": "eyeHeight",
          "label": "眼位高于台面",
          "min": 20,
          "max": 65,
          "step": 1,
          "unit": "cm"
        },
        {
          "key": "mirrorWidth",
          "label": "镜面宽度",
          "min": 20,
          "max": 60,
          "step": 1,
          "unit": "cm"
        }
      ],
      "sharedApparatus": [
        "ScaleRuler",
        "PlaneMirror",
        "LabBench",
        "LabelBadge",
        "ActionButton",
        "LineArrow2D",
        "MetalBlock",
        "CylinderRod",
        "Polyline3D"
      ]
    },
    {
      "id": "lever-equilibrium",
      "sceneId": "lever-equilibrium",
      "title": "探究施力角度对杠杆平衡的影响",
      "subject": "physics",
      "subjectZh": "物理",
      "stage": "junior",
      "stageZh": "初中",
      "topic": "简单机械与机械能",
      "path": "./experiments/physics/lever-equilibrium/index.js",
      "manifestPath": "./experiments/physics/lever-equilibrium/manifest.json",
      "defaults": {
        "mass": 300,
        "loadArm": 10,
        "effortArm": 30,
        "angle": 90,
        "force": 0.981
      },
      "fields": [
        {
          "key": "mass",
          "label": "悬挂负载",
          "min": 100,
          "max": 500,
          "step": 50,
          "unit": "g"
        },
        {
          "key": "loadArm",
          "label": "负载力臂",
          "min": 5,
          "max": 20,
          "step": 1,
          "unit": "cm"
        },
        {
          "key": "effortArm",
          "label": "支点到施力点",
          "min": 15,
          "max": 30,
          "step": 1,
          "unit": "cm"
        },
        {
          "key": "angle",
          "label": "拉力与水平杆夹角",
          "min": 20,
          "max": 90,
          "step": 1,
          "unit": "°"
        },
        {
          "key": "force",
          "label": "设定拉力",
          "min": 0,
          "max": 20,
          "step": 0.001,
          "unit": "N"
        }
      ],
      "sharedApparatus": [
        "SpringDynamometer",
        "ScaleRuler",
        "BrassWeight",
        "LabBench",
        "LabelBadge",
        "ActionButton",
        "LineArrow2D",
        "MetalBlock",
        "BoxBlock",
        "CylinderRod",
        "Polyline3D"
      ]
    },
    {
      "id": "pulley-comparison",
      "sceneId": "pulley-comparison",
      "title": "用定滑轮和动滑轮提升相同重物的对照",
      "subject": "physics",
      "subjectZh": "物理",
      "stage": "junior",
      "stageZh": "初中",
      "topic": "简单机械与机械能",
      "path": "./experiments/physics/pulley-comparison/index.js",
      "manifestPath": "./experiments/physics/pulley-comparison/manifest.json",
      "defaults": {
        "mass": 500,
        "height": 20
      },
      "fields": [
        {
          "key": "mass",
          "label": "每组负载质量",
          "min": 100,
          "max": 1000,
          "step": 50,
          "unit": "g"
        },
        {
          "key": "height",
          "label": "两组共同提升高度",
          "min": 0,
          "max": 30,
          "step": 1,
          "unit": "cm"
        }
      ],
      "sharedApparatus": [
        "SpringDynamometer",
        "ScaleRuler",
        "BrassWeight",
        "RetortStand",
        "LabBench",
        "LabelBadge",
        "ActionButton",
        "LineArrow2D",
        "MetalBlock",
        "BoxBlock",
        "CylinderRod",
        "Polyline3D",
        "PulleySheavePair"
      ]
    },
    {
      "id": "pulley-block",
      "sceneId": "pulley-block",
      "title": "滑轮组的绕绳方式与承重段数",
      "subject": "physics",
      "subjectZh": "物理",
      "stage": "junior",
      "stageZh": "初中",
      "topic": "简单机械与机械能",
      "path": "./experiments/physics/pulley-block/index.js",
      "manifestPath": "./experiments/physics/pulley-block/manifest.json",
      "defaults": {
        "mass": 600,
        "strands": 0,
        "height": 10
      },
      "fields": [
        {
          "key": "mass",
          "label": "被提升物体质量",
          "min": 200,
          "max": 1200,
          "step": 100,
          "unit": "g"
        },
        {
          "key": "strands",
          "label": "穿绳方式",
          "min": 0,
          "max": 1,
          "step": 1,
          "unit": "",
          "options": [
            {
              "value": 0,
              "label": "2段承重 · 固定端在上架"
            },
            {
              "value": 1,
              "label": "3段承重 · 固定端在随动架"
            }
          ]
        },
        {
          "key": "height",
          "label": "物体提升高度",
          "min": 0,
          "max": 25,
          "step": 1,
          "unit": "cm"
        }
      ],
      "sharedApparatus": [
        "SpringDynamometer",
        "ScaleRuler",
        "BrassWeight",
        "Pulley",
        "RetortStand",
        "LabBench",
        "LabelBadge",
        "ActionButton",
        "LineArrow2D",
        "MetalBlock",
        "BoxBlock",
        "CylinderRod",
        "Polyline3D",
        "PulleyYokeFrame"
      ]
    },
    {
      "id": "horizontal-fixed",
      "sceneId": "horizontal-fixed",
      "title": "用定滑轮改变水平牵引方向",
      "subject": "physics",
      "subjectZh": "物理",
      "stage": "junior",
      "stageZh": "初中",
      "topic": "简单机械与机械能",
      "path": "./experiments/physics/horizontal-fixed/index.js",
      "manifestPath": "./experiments/physics/horizontal-fixed/manifest.json",
      "defaults": {
        "mass": 600,
        "coefficient": 0.2,
        "distance": 15
      },
      "fields": [
        {
          "key": "mass",
          "label": "木块与配重总质量",
          "min": 300,
          "max": 1200,
          "step": 100,
          "unit": "g"
        },
        {
          "key": "coefficient",
          "label": "滑动摩擦因数",
          "min": 0.1,
          "max": 0.5,
          "step": 0.05,
          "unit": ""
        },
        {
          "key": "distance",
          "label": "木块向右位移",
          "min": 0,
          "max": 35,
          "step": 1,
          "unit": "cm"
        }
      ],
      "sharedApparatus": [
        "SpringDynamometer",
        "ScaleRuler",
        "BrassWeight",
        "Pulley",
        "LabBench",
        "LabelBadge",
        "ActionButton",
        "LineArrow2D",
        "MetalBlock",
        "BoxBlock",
        "CylinderRod",
        "Polyline3D"
      ]
    },
    {
      "id": "horizontal-moving",
      "sceneId": "horizontal-moving",
      "title": "水平动滑轮的拉力与位移",
      "subject": "physics",
      "subjectZh": "物理",
      "stage": "junior",
      "stageZh": "初中",
      "topic": "简单机械与机械能",
      "path": "./experiments/physics/horizontal-moving/index.js",
      "manifestPath": "./experiments/physics/horizontal-moving/manifest.json",
      "defaults": {
        "mass": 600,
        "coefficient": 0.2,
        "distance": 15
      },
      "fields": [
        {
          "key": "mass",
          "label": "木块与配重总质量",
          "min": 300,
          "max": 1200,
          "step": 100,
          "unit": "g"
        },
        {
          "key": "coefficient",
          "label": "滑动摩擦因数",
          "min": 0.1,
          "max": 0.5,
          "step": 0.05,
          "unit": ""
        },
        {
          "key": "distance",
          "label": "木块向右位移",
          "min": 0,
          "max": 35,
          "step": 1,
          "unit": "cm"
        }
      ],
      "sharedApparatus": [
        "SpringDynamometer",
        "ScaleRuler",
        "BrassWeight",
        "Pulley",
        "LabBench",
        "LabelBadge",
        "ActionButton",
        "LineArrow2D",
        "MetalBlock",
        "BoxBlock",
        "CylinderRod",
        "Polyline3D"
      ]
    },
    {
      "id": "piston-pump",
      "sceneId": "piston-pump",
      "title": "活塞式抽水机",
      "subject": "physics",
      "subjectZh": "物理",
      "stage": "junior",
      "stageZh": "初中",
      "topic": "压强与浮力",
      "path": "./experiments/physics/piston-pump/index.js",
      "manifestPath": "./experiments/physics/piston-pump/manifest.json",
      "defaults": {
        "diameter": 6,
        "stroke": 10,
        "cycles": 2,
        "period": 4
      },
      "fields": [
        {
          "key": "diameter",
          "label": "泵筒内径",
          "min": 4,
          "max": 8,
          "step": 1,
          "unit": "cm"
        },
        {
          "key": "stroke",
          "label": "活塞行程",
          "min": 5,
          "max": 12,
          "step": 1,
          "unit": "cm"
        },
        {
          "key": "cycles",
          "label": "完整提压次数",
          "min": 1,
          "max": 3,
          "step": 1,
          "unit": "次"
        },
        {
          "key": "period",
          "label": "每次提压用时",
          "min": 2,
          "max": 6,
          "step": 1,
          "unit": "s"
        }
      ],
      "sharedApparatus": [
        "ScaleRuler",
        "GlassTank",
        "LabBench",
        "LabelBadge",
        "ActionButton",
        "LineArrow2D",
        "MetalBlock",
        "CylinderRod",
        "Polyline3D",
        "OneWayCheckValve"
      ]
    },
    {
      "id": "solenoid",
      "sceneId": "solenoid",
      "title": "观察通电螺线管的磁场与磁极",
      "subject": "physics",
      "subjectZh": "物理",
      "stage": "junior",
      "stageZh": "初中",
      "topic": "电路与磁场",
      "path": "./experiments/physics/solenoid/index.js",
      "manifestPath": "./experiments/physics/solenoid/manifest.json",
      "defaults": {
        "current": 2,
        "turns": 24,
        "reversed": 0,
        "closed": 1
      },
      "fields": [
        {
          "key": "current",
          "label": "电流大小",
          "min": 0,
          "max": 3,
          "step": 0.1,
          "unit": "A"
        },
        {
          "key": "turns",
          "label": "线圈匝数",
          "min": 12,
          "max": 36,
          "step": 4,
          "unit": "匝"
        },
        {
          "key": "reversed",
          "label": "电源极性",
          "min": 0,
          "max": 1,
          "step": 1,
          "unit": "",
          "options": [
            {
              "label": "正向",
              "value": 0
            },
            {
              "label": "反向",
              "value": 1
            }
          ]
        },
        {
          "key": "closed",
          "label": "开关",
          "min": 0,
          "max": 1,
          "step": 1,
          "unit": "",
          "options": [
            {
              "label": "断开",
              "value": 0
            },
            {
              "label": "闭合",
              "value": 1
            }
          ]
        }
      ],
      "sharedApparatus": [
        "PowerSupply",
        "KnifeSwitch",
        "SolenoidCoil",
        "MagneticCompass",
        "CopperWire",
        "CircuitTerminal",
        "TerminalBlock",
        "LabBench",
        "CircuitLabelPlate",
        "LabelBadge",
        "ActionButton",
        "LineArrow2D",
        "MetalBlock",
        "BoxBlock",
        "CylinderRod",
        "Polyline3D"
      ]
    },
    {
      "id": "circuit",
      "sceneId": "circuit",
      "title": "组装电路",
      "subject": "physics",
      "subjectZh": "物理",
      "stage": "junior",
      "stageZh": "初中",
      "topic": "电路与磁场",
      "path": "./experiments/physics/circuit/index.js",
      "manifestPath": "./experiments/physics/circuit/manifest.json",
      "defaults": {
        "voltage": 2.5,
        "wires": 0,
        "closed": 0
      },
      "fields": [
        {
          "key": "voltage",
          "label": "电源电压",
          "min": 1.5,
          "max": 3,
          "step": 0.1,
          "unit": "V"
        },
        {
          "key": "wires",
          "label": "已接导线",
          "min": 0,
          "max": 3,
          "step": 1,
          "unit": "",
          "options": [
            {
              "label": "未接线",
              "value": 0
            },
            {
              "label": "第 1 段完成",
              "value": 1
            },
            {
              "label": "第 2 段完成",
              "value": 2
            },
            {
              "label": "三段全部完成",
              "value": 3
            }
          ]
        },
        {
          "key": "closed",
          "label": "开关",
          "min": 0,
          "max": 1,
          "step": 1,
          "unit": "",
          "options": [
            {
              "label": "断开",
              "value": 0
            },
            {
              "label": "闭合",
              "value": 1
            }
          ]
        }
      ],
      "sharedApparatus": [
        "PowerSupply",
        "KnifeSwitch",
        "LightBulb",
        "CopperWire",
        "CircuitTerminal",
        "TerminalBlock",
        "LabBench",
        "CircuitLabelPlate",
        "LabelBadge",
        "ActionButton",
        "MetalBlock",
        "BoxBlock",
        "CylinderRod",
        "Polyline3D"
      ]
    },
    {
      "id": "lamp-power",
      "sceneId": "lamp-power",
      "title": "测量灯泡的电功率",
      "subject": "physics",
      "subjectZh": "物理",
      "stage": "junior",
      "stageZh": "初中",
      "topic": "电路与磁场",
      "path": "./experiments/physics/lamp-power/index.js",
      "manifestPath": "./experiments/physics/lamp-power/manifest.json",
      "defaults": {
        "voltage": 3,
        "rheostat": 20,
        "closed": 0
      },
      "fields": [
        {
          "key": "voltage",
          "label": "电源电压",
          "min": 1,
          "max": 3,
          "step": 0.1,
          "unit": "V"
        },
        {
          "key": "rheostat",
          "label": "变阻器接入电阻",
          "min": 0,
          "max": 20,
          "step": 0.5,
          "unit": "Ω"
        },
        {
          "key": "closed",
          "label": "开关",
          "min": 0,
          "max": 1,
          "step": 1,
          "unit": "",
          "options": [
            {
              "label": "断开",
              "value": 0
            },
            {
              "label": "闭合",
              "value": 1
            }
          ]
        }
      ],
      "sharedApparatus": [
        "Voltmeter",
        "Ammeter",
        "DCMeter",
        "PedestalMeter",
        "PowerSupply",
        "KnifeSwitch",
        "LightBulb",
        "SlidingRheostat",
        "CopperWire",
        "CircuitTerminal",
        "TerminalBlock",
        "LabBench",
        "CircuitLabelPlate",
        "LabelBadge",
        "MetalBlock",
        "BoxBlock",
        "CylinderRod",
        "Polyline3D"
      ]
    },
    {
      "id": "atmosphere",
      "sceneId": "atmosphere",
      "title": "大气压的测量",
      "subject": "physics",
      "subjectZh": "物理",
      "stage": "junior",
      "stageZh": "初中",
      "topic": "压强与浮力",
      "path": "./experiments/physics/atmosphere/index.js",
      "manifestPath": "./experiments/physics/atmosphere/manifest.json",
      "defaults": {
        "pressure": 101.325,
        "angle": 0
      },
      "fields": [
        {
          "key": "pressure",
          "label": "大气压",
          "min": 60,
          "max": 110,
          "step": 0.005,
          "unit": "kPa"
        },
        {
          "key": "angle",
          "label": "玻璃管倾角",
          "min": 0,
          "max": 25,
          "step": 1,
          "unit": "°"
        }
      ],
      "sharedApparatus": [
        "ScaleRuler",
        "BarometerTube",
        "RetortStand",
        "LabBench",
        "LabelBadge",
        "ActionButton",
        "LineArrow2D",
        "MetalBlock",
        "CylinderRod",
        "Polyline3D"
      ]
    },
    {
      "id": "inclined-plane",
      "sceneId": "inclined-plane",
      "title": "测量斜面的机械效率",
      "subject": "physics",
      "subjectZh": "物理",
      "stage": "junior",
      "stageZh": "初中",
      "topic": "简单机械与机械能",
      "path": "./experiments/physics/inclined-plane/index.js",
      "manifestPath": "./experiments/physics/inclined-plane/manifest.json",
      "defaults": {
        "mass": 600,
        "angle": 30,
        "coefficient": 0.2,
        "distance": 30
      },
      "fields": [
        {
          "key": "mass",
          "label": "物体质量",
          "min": 200,
          "max": 1500,
          "step": 50,
          "unit": "g"
        },
        {
          "key": "angle",
          "label": "斜面倾角",
          "min": 15,
          "max": 45,
          "step": 1,
          "unit": "°"
        },
        {
          "key": "coefficient",
          "label": "滑动摩擦因数",
          "min": 0,
          "max": 0.4,
          "step": 0.05,
          "unit": ""
        },
        {
          "key": "distance",
          "label": "沿斜面移动距离",
          "min": 0,
          "max": 50,
          "step": 1,
          "unit": "cm"
        }
      ],
      "sharedApparatus": [
        "SpringDynamometer",
        "ScaleRuler",
        "LabBench",
        "LabelBadge",
        "ActionButton",
        "LineArrow2D",
        "MetalBlock",
        "BoxBlock",
        "CylinderRod",
        "Polyline3D"
      ]
    },
    {
      "id": "pulley-efficiency",
      "sceneId": "pulley-efficiency",
      "title": "测量滑轮组的机械效率",
      "subject": "physics",
      "subjectZh": "物理",
      "stage": "junior",
      "stageZh": "初中",
      "topic": "简单机械与机械能",
      "path": "./experiments/physics/pulley-efficiency/index.js",
      "manifestPath": "./experiments/physics/pulley-efficiency/manifest.json",
      "defaults": {
        "mass": 500,
        "pulleyMass": 150,
        "loss": 0.2,
        "height": 20
      },
      "fields": [
        {
          "key": "mass",
          "label": "被提升物体质量",
          "min": 200,
          "max": 1500,
          "step": 50,
          "unit": "g"
        },
        {
          "key": "pulleyMass",
          "label": "动滑轮组件质量",
          "min": 50,
          "max": 300,
          "step": 10,
          "unit": "g"
        },
        {
          "key": "loss",
          "label": "自由端等效摩擦拉力",
          "min": 0,
          "max": 1,
          "step": 0.05,
          "unit": "N"
        },
        {
          "key": "height",
          "label": "物体提升高度",
          "min": 0,
          "max": 40,
          "step": 1,
          "unit": "cm"
        }
      ],
      "sharedApparatus": [
        "SpringDynamometer",
        "ScaleRuler",
        "BrassWeight",
        "RetortStand",
        "LabBench",
        "LabelBadge",
        "ActionButton",
        "LineArrow2D",
        "MetalBlock",
        "BoxBlock",
        "CylinderRod",
        "Polyline3D"
      ]
    },
    {
      "id": "lifting-work",
      "sceneId": "lifting-work",
      "title": "测量提升物体所做的功",
      "subject": "physics",
      "subjectZh": "物理",
      "stage": "junior",
      "stageZh": "初中",
      "topic": "简单机械与机械能",
      "path": "./experiments/physics/lifting-work/index.js",
      "manifestPath": "./experiments/physics/lifting-work/manifest.json",
      "defaults": {
        "mass": 500,
        "height": 30
      },
      "fields": [
        {
          "key": "mass",
          "label": "物体质量",
          "min": 100,
          "max": 2000,
          "step": 50,
          "unit": "g"
        },
        {
          "key": "height",
          "label": "竖直提升高度",
          "min": 0,
          "max": 60,
          "step": 1,
          "unit": "cm"
        }
      ],
      "sharedApparatus": [
        "SpringDynamometer",
        "ScaleRuler",
        "BrassWeight",
        "RetortStand",
        "LabBench",
        "LabelBadge",
        "ActionButton",
        "LineArrow2D",
        "MetalBlock",
        "BoxBlock",
        "CylinderRod",
        "Polyline3D"
      ]
    },
    {
      "id": "mirror",
      "sceneId": "mirror",
      "title": "探究平面镜成像的特点",
      "subject": "physics",
      "subjectZh": "物理",
      "stage": "junior",
      "stageZh": "初中",
      "topic": "光与成像",
      "path": "./experiments/physics/mirror/index.js",
      "manifestPath": "./experiments/physics/mirror/manifest.json",
      "defaults": {
        "distance": 30,
        "height": 20
      },
      "fields": [
        {
          "key": "distance",
          "label": "物距",
          "min": 10,
          "max": 60,
          "step": 1,
          "unit": "cm"
        },
        {
          "key": "height",
          "label": "物高",
          "min": 10,
          "max": 25,
          "step": 1,
          "unit": "cm"
        }
      ],
      "sharedApparatus": [
        "ScaleRuler",
        "PlaneMirror",
        "LabBench",
        "LabelBadge",
        "ActionButton",
        "LineArrow2D",
        "MetalBlock",
        "CylinderRod",
        "Polyline3D"
      ]
    },
    {
      "id": "prism",
      "sceneId": "prism",
      "title": "观察光的色散",
      "subject": "physics",
      "subjectZh": "物理",
      "stage": "junior",
      "stageZh": "初中",
      "topic": "光与成像",
      "path": "./experiments/physics/prism/index.js",
      "manifestPath": "./experiments/physics/prism/manifest.json",
      "defaults": {
        "incidence": 50,
        "glass": 0,
        "color": 0
      },
      "fields": [
        {
          "key": "incidence",
          "label": "入射角（相对法线）",
          "min": 42,
          "max": 60,
          "step": 1,
          "unit": "°"
        },
        {
          "key": "glass",
          "label": "玻璃种类",
          "min": 0,
          "max": 1,
          "step": 1,
          "unit": "",
          "options": [
            {
              "label": "普通玻璃",
              "value": 0
            },
            {
              "label": "高色散玻璃",
              "value": 1
            }
          ]
        },
        {
          "key": "color",
          "label": "入射光",
          "min": 0,
          "max": 7,
          "step": 1,
          "unit": "",
          "options": [
            {
              "label": "白光",
              "value": 0
            },
            {
              "label": "红",
              "value": 1
            },
            {
              "label": "橙",
              "value": 2
            },
            {
              "label": "黄",
              "value": 3
            },
            {
              "label": "绿",
              "value": 4
            },
            {
              "label": "青",
              "value": 5
            },
            {
              "label": "蓝",
              "value": 6
            },
            {
              "label": "紫",
              "value": 7
            }
          ]
        }
      ],
      "sharedApparatus": [
        "TriangularPrism",
        "LabBench",
        "LabelBadge",
        "ActionButton",
        "LineArrow2D",
        "MetalBlock",
        "CylinderRod",
        "Polyline3D",
        "LaserSourceBox",
        "OpticalScreen"
      ]
    },
    {
      "id": "magnet",
      "sceneId": "magnet",
      "title": "用小磁针观察条形磁铁周围的磁场方向",
      "subject": "physics",
      "subjectZh": "物理",
      "stage": "junior",
      "stageZh": "初中",
      "topic": "电路与磁场",
      "path": "./experiments/physics/magnet/index.js",
      "manifestPath": "./experiments/physics/magnet/manifest.json",
      "defaults": {
        "x": 1.5,
        "z": 1.2,
        "polarity": 0
      },
      "fields": [
        {
          "key": "x",
          "label": "指南针横向坐标",
          "min": -2.5,
          "max": 2.5,
          "step": 0.1,
          "unit": "示意单位"
        },
        {
          "key": "z",
          "label": "指南针前后坐标",
          "min": 0.65,
          "max": 1.8,
          "step": 0.05,
          "unit": "示意单位"
        },
        {
          "key": "polarity",
          "label": "磁铁方向",
          "min": 0,
          "max": 1,
          "step": 1,
          "unit": "",
          "options": [
            {
              "label": "左 N 右 S",
              "value": 0
            },
            {
              "label": "左 S 右 N",
              "value": 1
            }
          ]
        }
      ],
      "sharedApparatus": [
        "BarMagnet",
        "MagneticCompass",
        "LabBench",
        "LabelBadge",
        "ActionButton",
        "MetalBlock",
        "CylinderRod",
        "Polyline3D"
      ]
    },
    {
      "id": "ammeter",
      "sceneId": "ammeter",
      "title": "练习使用电流表",
      "subject": "physics",
      "subjectZh": "物理",
      "stage": "junior",
      "stageZh": "初中",
      "topic": "电路与磁场",
      "path": "./experiments/physics/ammeter/index.js",
      "manifestPath": "./experiments/physics/ammeter/manifest.json",
      "defaults": {
        "voltage": 3,
        "resistance": 10,
        "closed": 0,
        "range": 0,
        "reversed": 0
      },
      "fields": [
        {
          "key": "voltage",
          "label": "电源电压",
          "min": 1.5,
          "max": 6,
          "step": 0.5,
          "unit": "V"
        },
        {
          "key": "resistance",
          "label": "负载电阻",
          "min": 2,
          "max": 30,
          "step": 1,
          "unit": "Ω"
        },
        {
          "key": "closed",
          "label": "开关状态",
          "min": 0,
          "max": 1,
          "step": 1,
          "unit": "",
          "options": [
            {
              "label": "断开",
              "value": 0
            },
            {
              "label": "闭合",
              "value": 1
            }
          ]
        },
        {
          "key": "range",
          "label": "电流表量程",
          "min": 0,
          "max": 1,
          "step": 1,
          "unit": "",
          "options": [
            {
              "label": "0.6 A",
              "value": 0
            },
            {
              "label": "3 A",
              "value": 1
            }
          ]
        },
        {
          "key": "reversed",
          "label": "接线极性",
          "min": 0,
          "max": 1,
          "step": 1,
          "unit": "",
          "options": [
            {
              "label": "正向接线",
              "value": 0
            },
            {
              "label": "反向接线",
              "value": 1
            }
          ]
        }
      ],
      "sharedApparatus": [
        "Ammeter",
        "DCMeter",
        "FixedResistor",
        "LabBench",
        "LabelBadge",
        "ActionButton",
        "MetalBlock",
        "CylinderRod",
        "Polyline3D"
      ]
    },
    {
      "id": "balance",
      "sceneId": "balance",
      "title": "用托盘天平测量物体的质量",
      "subject": "physics",
      "subjectZh": "物理",
      "stage": "junior",
      "stageZh": "初中",
      "topic": "质量、弹力与平衡",
      "path": "./experiments/physics/balance/index.js",
      "manifestPath": "./experiments/physics/balance/manifest.json",
      "defaults": {
        "mass": 137,
        "weights": 100,
        "rider": 0
      },
      "fields": [
        {
          "key": "mass",
          "label": "待测物体质量",
          "min": 50,
          "max": 300,
          "step": 1,
          "unit": "g"
        },
        {
          "key": "weights",
          "label": "右盘砝码总质量",
          "min": 0,
          "max": 300,
          "step": 5,
          "unit": "g"
        },
        {
          "key": "rider",
          "label": "游码示值",
          "min": 0,
          "max": 5,
          "step": 0.1,
          "unit": "g"
        }
      ],
      "sharedApparatus": [
        "PanBalance",
        "BalanceDialScale",
        "BrassWeight",
        "LabBench",
        "LabelBadge",
        "ActionButton",
        "MetalBlock",
        "BoxBlock",
        "CylinderRod"
      ]
    },
    {
      "id": "buoyancy",
      "sceneId": "buoyancy",
      "title": "探究浮力的大小与排开液体所受重力的关系",
      "subject": "physics",
      "subjectZh": "物理",
      "stage": "junior",
      "stageZh": "初中",
      "topic": "压强与浮力",
      "path": "./experiments/physics/buoyancy/index.js",
      "manifestPath": "./experiments/physics/buoyancy/manifest.json",
      "defaults": {
        "mass": 800,
        "volume": 200,
        "immersion": 50,
        "density": 1000
      },
      "fields": [
        {
          "key": "mass",
          "label": "物体质量",
          "min": 700,
          "max": 1200,
          "step": 50,
          "unit": "g"
        },
        {
          "key": "volume",
          "label": "物体体积",
          "min": 100,
          "max": 500,
          "step": 10,
          "unit": "cm³"
        },
        {
          "key": "immersion",
          "label": "浸入体积比例",
          "min": 0,
          "max": 100,
          "step": 1,
          "unit": "%"
        },
        {
          "key": "density",
          "label": "液体密度",
          "min": 800,
          "max": 1300,
          "step": 50,
          "unit": "kg/m³"
        }
      ],
      "sharedApparatus": [
        "SpringDynamometer",
        "ScaleRuler",
        "RetortStand",
        "GlassTank",
        "GlassSiphonTube",
        "LabBench",
        "LabelBadge",
        "ActionButton",
        "LineArrow2D",
        "MetalBlock",
        "BoxBlock",
        "CylinderRod",
        "Polyline3D",
        "OverflowCup"
      ]
    },
    {
      "id": "pulley",
      "sceneId": "pulley",
      "title": "研究定滑轮和动滑轮的特点",
      "subject": "physics",
      "subjectZh": "物理",
      "stage": "junior",
      "stageZh": "初中",
      "topic": "简单机械与机械能",
      "path": "./experiments/physics/pulley/index.js",
      "manifestPath": "./experiments/physics/pulley/manifest.json",
      "defaults": {
        "mass": 500,
        "distance": 20,
        "mode": 0
      },
      "fields": [
        {
          "key": "mass",
          "label": "物体质量",
          "min": 100,
          "max": 1000,
          "step": 50,
          "unit": "g"
        },
        {
          "key": "distance",
          "label": "自由端移动距离",
          "min": 0,
          "max": 70,
          "step": 1,
          "unit": "cm"
        },
        {
          "key": "mode",
          "label": "记录对象",
          "min": 0,
          "max": 1,
          "step": 1,
          "unit": "",
          "options": [
            {
              "label": "定滑轮",
              "value": 0
            },
            {
              "label": "动滑轮",
              "value": 1
            }
          ]
        }
      ],
      "sharedApparatus": [
        "BrassWeight",
        "RetortStand",
        "LabBench",
        "LabelBadge",
        "ActionButton",
        "LineArrow2D",
        "MetalBlock",
        "CylinderRod",
        "Polyline3D"
      ]
    },
    {
      "id": "friction",
      "sceneId": "friction",
      "title": "探究滑动摩擦力大小与哪些因素有关",
      "subject": "physics",
      "subjectZh": "物理",
      "stage": "junior",
      "stageZh": "初中",
      "topic": "运动与摩擦",
      "path": "./experiments/physics/friction/index.js",
      "manifestPath": "./experiments/physics/friction/manifest.json",
      "defaults": {
        "mass": 600,
        "coefficient": 0.3,
        "distance": 20
      },
      "fields": [
        {
          "key": "mass",
          "label": "木块与砝码总质量",
          "min": 200,
          "max": 1200,
          "step": 200,
          "unit": "g"
        },
        {
          "key": "coefficient",
          "label": "滑动摩擦因数",
          "min": 0.1,
          "max": 0.6,
          "step": 0.05,
          "unit": ""
        },
        {
          "key": "distance",
          "label": "拉动距离",
          "min": 0,
          "max": 80,
          "step": 1,
          "unit": "cm"
        }
      ],
      "sharedApparatus": [
        "SpringDynamometer",
        "ScaleRuler",
        "BrassWeight",
        "LabBench",
        "LabelBadge",
        "ActionButton",
        "LineArrow2D",
        "MetalBlock",
        "BoxBlock",
        "CylinderRod",
        "Polyline3D"
      ]
    },
    {
      "id": "pressure",
      "sceneId": "pressure",
      "title": "探究液体压强与哪些因素有关",
      "subject": "physics",
      "subjectZh": "物理",
      "stage": "junior",
      "stageZh": "初中",
      "topic": "压强与浮力",
      "path": "./experiments/physics/pressure/index.js",
      "manifestPath": "./experiments/physics/pressure/manifest.json",
      "defaults": {
        "depth": 20,
        "density": 1000,
        "orientation": 0
      },
      "fields": [
        {
          "key": "depth",
          "label": "探头距液面深度",
          "min": 0,
          "max": 40,
          "step": 1,
          "unit": "cm"
        },
        {
          "key": "density",
          "label": "液体密度",
          "min": 800,
          "max": 1300,
          "step": 50,
          "unit": "kg/m³"
        },
        {
          "key": "orientation",
          "label": "探头朝向",
          "min": 0,
          "max": 270,
          "step": 90,
          "unit": "°",
          "options": [
            {
              "value": 0,
              "label": "0°"
            },
            {
              "value": 90,
              "label": "90°"
            },
            {
              "value": 180,
              "label": "180°"
            },
            {
              "value": 270,
              "label": "270°"
            }
          ]
        }
      ],
      "sharedApparatus": [
        "DCMeter",
        "ScaleRuler",
        "RetortStand",
        "GlassTank",
        "GlassSiphonTube",
        "LabBench",
        "LabelBadge",
        "ActionButton",
        "LineArrow2D",
        "MetalBlock",
        "CylinderRod",
        "Polyline3D",
        "UTubePressureProbe"
      ]
    },
    {
      "id": "vessels",
      "sceneId": "vessels",
      "title": "连通器原理",
      "subject": "physics",
      "subjectZh": "物理",
      "stage": "junior",
      "stageZh": "初中",
      "topic": "压强与浮力",
      "path": "./experiments/physics/vessels/index.js",
      "manifestPath": "./experiments/physics/vessels/manifest.json",
      "defaults": {
        "volume": 1800,
        "leftArea": 30,
        "rightArea": 60,
        "density": 1000
      },
      "fields": [
        {
          "key": "volume",
          "label": "底管以上液体体积",
          "min": 100,
          "max": 2000,
          "step": 100,
          "unit": "mL"
        },
        {
          "key": "leftArea",
          "label": "左管截面积",
          "min": 30,
          "max": 150,
          "step": 10,
          "unit": "cm²"
        },
        {
          "key": "rightArea",
          "label": "右管截面积",
          "min": 30,
          "max": 150,
          "step": 10,
          "unit": "cm²"
        },
        {
          "key": "density",
          "label": "同种液体密度",
          "min": 800,
          "max": 1300,
          "step": 50,
          "unit": "kg/m³"
        }
      ],
      "sharedApparatus": [
        "ScaleRuler",
        "GlassTank",
        "GlassSiphonTube",
        "LabBench",
        "LabelBadge",
        "ActionButton",
        "MetalBlock",
        "CylinderRod",
        "Polyline3D"
      ]
    },
    {
      "id": "two-forces",
      "sceneId": "two-forces",
      "title": "探究二力平衡的条件",
      "subject": "physics",
      "subjectZh": "物理",
      "stage": "junior",
      "stageZh": "初中",
      "topic": "质量、弹力与平衡",
      "path": "./experiments/physics/two-forces/index.js",
      "manifestPath": "./experiments/physics/two-forces/manifest.json",
      "defaults": {
        "left": 2,
        "right": 2,
        "separation": 0
      },
      "fields": [
        {
          "key": "left",
          "label": "左向拉力",
          "min": 1,
          "max": 5,
          "step": 0.1,
          "unit": "N"
        },
        {
          "key": "right",
          "label": "右向拉力",
          "min": 1,
          "max": 5,
          "step": 0.1,
          "unit": "N"
        },
        {
          "key": "separation",
          "label": "作用线间距",
          "min": 0,
          "max": 15,
          "step": 1,
          "unit": "cm"
        }
      ],
      "sharedApparatus": [
        "SpringDynamometer",
        "ScaleRuler",
        "LabBench",
        "LabelBadge",
        "ActionButton",
        "LineArrow2D",
        "MetalBlock",
        "BoxBlock",
        "CylinderRod",
        "Polyline3D"
      ]
    },
    {
      "id": "solid-pressure",
      "sceneId": "solid-pressure",
      "title": "压力和受力面积对海绵形变的影响",
      "subject": "physics",
      "subjectZh": "物理",
      "stage": "junior",
      "stageZh": "初中",
      "topic": "压强与浮力",
      "path": "./experiments/physics/solid-pressure/index.js",
      "manifestPath": "./experiments/physics/solid-pressure/manifest.json",
      "defaults": {
        "mass": 2,
        "face": 2
      },
      "fields": [
        {
          "key": "mass",
          "label": "物块与配重总质量",
          "min": 2,
          "max": 6,
          "step": 1,
          "unit": "kg"
        },
        {
          "key": "face",
          "label": "接触面",
          "min": 0,
          "max": 2,
          "step": 1,
          "unit": "",
          "options": [
            {
              "value": 0,
              "label": "5 × 10 cm"
            },
            {
              "value": 1,
              "label": "20 × 5 cm"
            },
            {
              "value": 2,
              "label": "20 × 10 cm"
            }
          ]
        }
      ],
      "sharedApparatus": [
        "LabBench",
        "LabelBadge",
        "ActionButton",
        "LineArrow2D",
        "MetalBlock",
        "BoxBlock",
        "CylinderRod",
        "Polyline3D",
        "DeformablePressureSponge"
      ]
    },
    {
      "id": "kinetic-energy",
      "sceneId": "kinetic-energy",
      "title": "研究物体的动能跟哪些因素有关",
      "subject": "physics",
      "subjectZh": "物理",
      "stage": "junior",
      "stageZh": "初中",
      "topic": "简单机械与机械能",
      "path": "./experiments/physics/kinetic-energy/index.js",
      "manifestPath": "./experiments/physics/kinetic-energy/manifest.json",
      "defaults": {
        "mass": 200,
        "speed": 1
      },
      "fields": [
        {
          "key": "mass",
          "label": "小车总质量",
          "min": 100,
          "max": 300,
          "step": 50,
          "unit": "g"
        },
        {
          "key": "speed",
          "label": "碰撞前速度",
          "min": 0.5,
          "max": 1.5,
          "step": 0.1,
          "unit": "m/s"
        }
      ],
      "sharedApparatus": [
        "ScaleRuler",
        "BrassWeight",
        "LabBench",
        "LabelBadge",
        "ActionButton",
        "LineArrow2D",
        "MetalBlock",
        "BoxBlock",
        "CylinderRod",
        "Polyline3D"
      ]
    },
    {
      "id": "pendulum",
      "sceneId": "pendulum",
      "title": "探究单摆周期与摆长的关系",
      "subject": "physics",
      "subjectZh": "物理",
      "stage": "junior",
      "stageZh": "初中",
      "topic": "运动与摩擦",
      "path": "./experiments/physics/pendulum/index.js",
      "manifestPath": "./experiments/physics/pendulum/manifest.json",
      "defaults": {
        "length": 1,
        "angle": 8,
        "gravity": 9.81
      },
      "fields": [
        {
          "key": "length",
          "label": "摆长（悬点到球心）",
          "min": 0.4,
          "max": 1.8,
          "step": 0.05,
          "unit": "m"
        },
        {
          "key": "angle",
          "label": "释放角度",
          "min": -12,
          "max": 12,
          "step": 1,
          "unit": "°"
        },
        {
          "key": "gravity",
          "label": "重力加速度",
          "min": 1.62,
          "max": 20,
          "step": 0.01,
          "unit": "m/s²"
        }
      ],
      "sharedApparatus": [
        "ScaleRuler",
        "PendulumBobAssembly",
        "SupportBase",
        "LabelBadge",
        "MetalBlock",
        "BoxBlock",
        "CylinderRod",
        "Polyline3D"
      ]
    },
    {
      "id": "lever",
      "sceneId": "lever",
      "title": "探究杠杆的平衡条件",
      "subject": "physics",
      "subjectZh": "物理",
      "stage": "junior",
      "stageZh": "初中",
      "topic": "简单机械与机械能",
      "path": "./experiments/physics/lever/index.js",
      "manifestPath": "./experiments/physics/lever/manifest.json",
      "defaults": {
        "leftCount": 2,
        "rightCount": 2,
        "leftHook": 3,
        "rightHook": 3
      },
      "fields": [
        {
          "key": "leftCount",
          "label": "左侧钩码",
          "min": 1,
          "max": 6,
          "step": 1,
          "unit": "个 × 50 g"
        },
        {
          "key": "leftHook",
          "label": "左挂点",
          "min": 1,
          "max": 6,
          "step": 1,
          "unit": "格 × 5 cm"
        },
        {
          "key": "rightCount",
          "label": "右侧钩码",
          "min": 1,
          "max": 6,
          "step": 1,
          "unit": "个 × 50 g"
        },
        {
          "key": "rightHook",
          "label": "右挂点",
          "min": 1,
          "max": 6,
          "step": 1,
          "unit": "格 × 5 cm"
        }
      ],
      "sharedApparatus": [
        "HookedWeights",
        "LeverBeam",
        "SupportBase",
        "LabelBadge",
        "LineArrow2D",
        "MetalBlock",
        "BoxBlock",
        "CylinderRod",
        "Polyline3D"
      ]
    },
    {
      "id": "lens",
      "sceneId": "lens",
      "title": "探究凸透镜成像的规律",
      "subject": "physics",
      "subjectZh": "物理",
      "stage": "junior",
      "stageZh": "初中",
      "topic": "光与成像",
      "path": "./experiments/physics/lens/index.js",
      "manifestPath": "./experiments/physics/lens/manifest.json",
      "defaults": {
        "object": 30,
        "screen": 30,
        "focal": 15
      },
      "fields": [
        {
          "key": "object",
          "label": "物距 u",
          "min": 5,
          "max": 60,
          "step": 1,
          "unit": "cm"
        },
        {
          "key": "screen",
          "label": "光屏到透镜",
          "min": 5,
          "max": 60,
          "step": 1,
          "unit": "cm"
        },
        {
          "key": "focal",
          "label": "焦距 f",
          "min": 8,
          "max": 15,
          "step": 1,
          "unit": "cm"
        }
      ],
      "sharedApparatus": [
        "ConvexLens",
        "OpticalBench",
        "OpticalCandle",
        "OpticalFlame",
        "BrassOpticalStand",
        "LabelBadge",
        "Polyline3D",
        "OpticalScreen"
      ]
    },
    {
      "id": "geo-contours",
      "sceneId": "geo-contours",
      "title": "等高线地形与剖面",
      "subject": "geography",
      "subjectZh": "地理",
      "stage": "junior",
      "stageZh": "初中",
      "topic": "地理工具",
      "path": "./experiments/geography/geo-contours/index.js",
      "manifestPath": "./experiments/geography/geo-contours/manifest.json",
      "defaults": {
        "level": 530,
        "transect": 0
      },
      "fields": [
        {
          "key": "level",
          "label": "切片海拔",
          "min": 150,
          "max": 850,
          "step": 10,
          "unit": "m"
        },
        {
          "key": "transect",
          "label": "剖面位置",
          "min": -90,
          "max": 90,
          "step": 2,
          "unit": "%"
        }
      ],
      "sharedApparatus": [
        "LabelBadge",
        "Polyline3D",
        "TerrainBlock",
        "ContourTopographyModel"
      ]
    },
    {
      "id": "geo-rotation",
      "sceneId": "geo-rotation",
      "title": "地球自转与昼夜交替",
      "subject": "geography",
      "subjectZh": "地理",
      "stage": "junior",
      "stageZh": "初中",
      "topic": "地球的运动",
      "path": "./experiments/geography/geo-rotation/index.js",
      "manifestPath": "./experiments/geography/geo-rotation/manifest.json",
      "defaults": {
        "utc": 8.5,
        "city": 0
      },
      "fields": [
        {
          "key": "utc",
          "label": "基准太阳时",
          "min": 0,
          "max": 24,
          "step": 0.25,
          "unit": "h"
        },
        {
          "key": "city",
          "label": "观察城市",
          "min": 0,
          "max": 3,
          "step": 1,
          "unit": "",
          "options": [
            {
              "label": "北京",
              "value": 0
            },
            {
              "label": "伦敦",
              "value": 1
            },
            {
              "label": "纽约",
              "value": 2
            },
            {
              "label": "悉尼",
              "value": 3
            }
          ]
        }
      ],
      "sharedApparatus": [
        "LabelBadge",
        "ArrowVector",
        "EarthGlobe",
        "GraticuleGlobe"
      ]
    },
    {
      "id": "geo-seasons",
      "sceneId": "geo-seasons",
      "title": "地球公转与四季",
      "subject": "geography",
      "subjectZh": "地理",
      "stage": "junior",
      "stageZh": "初中",
      "topic": "地球的运动",
      "path": "./experiments/geography/geo-seasons/index.js",
      "manifestPath": "./experiments/geography/geo-seasons/manifest.json",
      "defaults": {
        "day": 172,
        "lat": 40
      },
      "fields": [
        {
          "key": "day",
          "label": "一年中的第几天",
          "min": 1,
          "max": 365,
          "step": 1,
          "unit": "日"
        },
        {
          "key": "lat",
          "label": "对照纬度绝对值",
          "min": 0,
          "max": 90,
          "step": 1,
          "unit": "°"
        }
      ],
      "sharedApparatus": [
        "LabelBadge",
        "ArrowVector",
        "EarthGlobe",
        "SunSphere"
      ]
    },
    {
      "id": "geo-graticule",
      "sceneId": "geo-graticule",
      "title": "地球仪与经纬网定位",
      "subject": "geography",
      "subjectZh": "地理",
      "stage": "junior",
      "stageZh": "初中",
      "topic": "地理工具",
      "path": "./experiments/geography/geo-graticule/index.js",
      "manifestPath": "./experiments/geography/geo-graticule/manifest.json",
      "defaults": {
        "lat": 39.9,
        "lon": 116.4
      },
      "fields": [
        {
          "key": "lat",
          "label": "纬度",
          "min": -90,
          "max": 90,
          "step": 0.1,
          "unit": "°"
        },
        {
          "key": "lon",
          "label": "经度",
          "min": -180,
          "max": 180,
          "step": 0.1,
          "unit": "°"
        }
      ],
      "sharedApparatus": [
        "LabelBadge",
        "ArrowVector",
        "EarthGlobe",
        "GraticuleGlobe",
        "GeoPinMarker"
      ]
    },
    {
      "id": "geo-plates",
      "sceneId": "geo-plates",
      "title": "板块边界与火山、地震带",
      "subject": "geography",
      "subjectZh": "地理",
      "stage": "junior",
      "stageZh": "初中",
      "topic": "地球的表层",
      "path": "./experiments/geography/geo-plates/index.js",
      "manifestPath": "./experiments/geography/geo-plates/manifest.json",
      "defaults": {
        "mode": 0,
        "amount": 76,
        "quakes": 1
      },
      "fields": [
        {
          "key": "mode",
          "label": "板块边界",
          "min": 0,
          "max": 2,
          "step": 1,
          "unit": "",
          "options": [
            {
              "label": "汇聚 · 海洋板块俯冲",
              "value": 0
            },
            {
              "label": "张裂 · 洋中脊扩张",
              "value": 1
            },
            {
              "label": "转换 · 水平错动",
              "value": 2
            }
          ]
        },
        {
          "key": "amount",
          "label": "演示位移进度",
          "min": 0,
          "max": 100,
          "step": 2,
          "unit": "%"
        },
        {
          "key": "quakes",
          "label": "震源标记",
          "min": 0,
          "max": 1,
          "step": 1,
          "unit": "",
          "options": [
            {
              "label": "关闭",
              "value": 0
            },
            {
              "label": "显示",
              "value": 1
            }
          ]
        }
      ],
      "sharedApparatus": [
        "LabelBadge",
        "ArrowVector",
        "TerrainBlock",
        "PlateTectonicsModel"
      ]
    },
    {
      "id": "geo-erosion",
      "sceneId": "geo-erosion",
      "title": "植被覆盖与水土流失",
      "subject": "geography",
      "subjectZh": "地理",
      "stage": "junior",
      "stageZh": "初中",
      "topic": "地理实践",
      "path": "./experiments/geography/geo-erosion/index.js",
      "manifestPath": "./experiments/geography/geo-erosion/manifest.json",
      "defaults": {
        "rain": 2,
        "cover": 75,
        "slope": 20
      },
      "fields": [
        {
          "key": "rain",
          "label": "降雨强度等级",
          "min": 1,
          "max": 3,
          "step": 1,
          "unit": "级"
        },
        {
          "key": "cover",
          "label": "右侧植被覆盖",
          "min": 0,
          "max": 100,
          "step": 5,
          "unit": "%"
        },
        {
          "key": "slope",
          "label": "两组共同坡度",
          "min": 8,
          "max": 34,
          "step": 1,
          "unit": "°"
        }
      ],
      "sharedApparatus": [
        "LabelBadge",
        "CylinderRod",
        "TerrainBlock"
      ]
    },
    {
      "id": "geo-ocean",
      "sceneId": "geo-ocean",
      "title": "从大陆架到深海：海底地形",
      "subject": "geography",
      "subjectZh": "地理",
      "stage": "junior",
      "stageZh": "初中",
      "topic": "地球的表层",
      "path": "./experiments/geography/geo-ocean/index.js",
      "manifestPath": "./experiments/geography/geo-ocean/manifest.json",
      "defaults": {
        "position": 39,
        "section": 10,
        "water": 1
      },
      "fields": [
        {
          "key": "position",
          "label": "从岸向海位置",
          "min": 0,
          "max": 100,
          "step": 1,
          "unit": "%"
        },
        {
          "key": "section",
          "label": "剖面位置",
          "min": -80,
          "max": 80,
          "step": 1,
          "unit": "%"
        },
        {
          "key": "water",
          "label": "海面参照",
          "min": 0,
          "max": 1,
          "step": 1,
          "unit": "",
          "options": [
            {
              "label": "隐藏",
              "value": 0
            },
            {
              "label": "显示",
              "value": 1
            }
          ]
        }
      ],
      "sharedApparatus": [
        "LabelBadge",
        "Polyline3D",
        "TerrainBlock"
      ]
    },
    {
      "id": "geo-fronts",
      "sceneId": "geo-fronts",
      "title": "冷锋与暖锋",
      "subject": "geography",
      "subjectZh": "地理",
      "stage": "high",
      "stageZh": "高中",
      "topic": "天气系统",
      "path": "./experiments/geography/geo-fronts/index.js",
      "manifestPath": "./experiments/geography/geo-fronts/manifest.json",
      "defaults": {
        "mode": 0,
        "progress": 56,
        "moist": 1
      },
      "fields": [
        {
          "key": "mode",
          "label": "锋面类型",
          "min": 0,
          "max": 1,
          "step": 1,
          "unit": "",
          "options": [
            {
              "label": "冷锋",
              "value": 0
            },
            {
              "label": "暖锋",
              "value": 1
            }
          ]
        },
        {
          "key": "progress",
          "label": "锋面推进",
          "min": 0,
          "max": 100,
          "step": 2,
          "unit": "%"
        },
        {
          "key": "moist",
          "label": "暖气团水汽条件",
          "min": 0,
          "max": 1,
          "step": 1,
          "unit": "",
          "options": [
            {
              "label": "偏干示意",
              "value": 0
            },
            {
              "label": "水汽充足",
              "value": 1
            }
          ]
        }
      ],
      "sharedApparatus": [
        "LabelBadge",
        "ArrowVector",
        "Polyline3D",
        "TerrainBlock"
      ]
    },
    {
      "id": "geo-breezes",
      "sceneId": "geo-breezes",
      "title": "热力环流与海陆风",
      "subject": "geography",
      "subjectZh": "地理",
      "stage": "high",
      "stageZh": "高中",
      "topic": "大气运动",
      "path": "./experiments/geography/geo-breezes/index.js",
      "manifestPath": "./experiments/geography/geo-breezes/manifest.json",
      "defaults": {
        "hour": 15
      },
      "fields": [
        {
          "key": "hour",
          "label": "当地示意时刻",
          "min": 0,
          "max": 24,
          "step": 1,
          "unit": "h"
        }
      ],
      "sharedApparatus": [
        "LabelBadge",
        "ArrowVector",
        "Polyline3D",
        "WindFlowArrows",
        "CoastalWaterPlane",
        "TerrainBlock"
      ]
    },
    {
      "id": "geo-folds-faults",
      "sceneId": "geo-folds-faults",
      "title": "褶皱与断层",
      "subject": "geography",
      "subjectZh": "地理",
      "stage": "high",
      "stageZh": "高中",
      "topic": "地质构造",
      "path": "./experiments/geography/geo-folds-faults/index.js",
      "manifestPath": "./experiments/geography/geo-folds-faults/manifest.json",
      "defaults": {
        "mode": 0,
        "amount": 72
      },
      "fields": [
        {
          "key": "mode",
          "label": "构造类型",
          "min": 0,
          "max": 3,
          "step": 1,
          "unit": "",
          "options": [
            {
              "label": "褶皱",
              "value": 0
            },
            {
              "label": "正断层",
              "value": 1
            },
            {
              "label": "逆断层",
              "value": 2
            },
            {
              "label": "走滑断层",
              "value": 3
            }
          ]
        },
        {
          "key": "amount",
          "label": "变形进度",
          "min": 0,
          "max": 100,
          "step": 2,
          "unit": "%"
        }
      ],
      "sharedApparatus": [
        "LabelBadge",
        "ArrowVector",
        "Polyline3D",
        "TerrainBlock",
        "FoldsFaultsModel"
      ]
    },
    {
      "id": "geo-global-circulation",
      "sceneId": "geo-global-circulation",
      "title": "三圈环流与气压带、风带",
      "subject": "geography",
      "subjectZh": "地理",
      "stage": "high",
      "stageZh": "高中",
      "topic": "大气运动",
      "path": "./experiments/geography/geo-global-circulation/index.js",
      "manifestPath": "./experiments/geography/geo-global-circulation/manifest.json",
      "defaults": {
        "latitude": 16,
        "layer": 0
      },
      "fields": [
        {
          "key": "latitude",
          "label": "观察纬度",
          "min": -90,
          "max": 90,
          "step": 2,
          "unit": "°"
        },
        {
          "key": "layer",
          "label": "显示层",
          "min": 0,
          "max": 2,
          "step": 1,
          "unit": "",
          "options": [
            {
              "label": "综合对照",
              "value": 0
            },
            {
              "label": "垂直环流",
              "value": 1
            },
            {
              "label": "近地面风带",
              "value": 2
            }
          ]
        }
      ],
      "sharedApparatus": [
        "LabelBadge",
        "Polyline3D",
        "WindFlowArrows"
      ]
    },
    {
      "id": "geo-alluvial-fan",
      "sceneId": "geo-alluvial-fan",
      "title": "冲积扇形成",
      "subject": "geography",
      "subjectZh": "地理",
      "stage": "high",
      "stageZh": "高中",
      "topic": "地貌过程",
      "path": "./experiments/geography/geo-alluvial-fan/index.js",
      "manifestPath": "./experiments/geography/geo-alluvial-fan/manifest.json",
      "defaults": {
        "progress": 74,
        "supply": 1
      },
      "fields": [
        {
          "key": "progress",
          "label": "沉积进程",
          "min": 0,
          "max": 100,
          "step": 2,
          "unit": "%"
        },
        {
          "key": "supply",
          "label": "来沙量示意",
          "min": 0,
          "max": 2,
          "step": 1,
          "unit": "",
          "options": [
            {
              "label": "较低",
              "value": 0
            },
            {
              "label": "中等",
              "value": 1
            },
            {
              "label": "较高",
              "value": 2
            }
          ]
        }
      ],
      "sharedApparatus": [
        "LabelBadge",
        "Polyline3D",
        "TerrainBlock",
        "LandformTerrainMesh",
        "AlluvialFanModel"
      ]
    },
    {
      "id": "geo-groundwater",
      "sceneId": "geo-groundwater",
      "title": "水循环与地下水",
      "subject": "geography",
      "subjectZh": "地理",
      "stage": "high",
      "stageZh": "高中",
      "topic": "水循环",
      "path": "./experiments/geography/geo-groundwater/index.js",
      "manifestPath": "./experiments/geography/geo-groundwater/manifest.json",
      "defaults": {
        "progress": 70,
        "soil": 0,
        "section": 1
      },
      "fields": [
        {
          "key": "progress",
          "label": "降雨进程",
          "min": 0,
          "max": 100,
          "step": 2,
          "unit": "%"
        },
        {
          "key": "soil",
          "label": "地表入渗条件",
          "min": 0,
          "max": 1,
          "step": 1,
          "unit": "",
          "options": [
            {
              "label": "较易入渗",
              "value": 0
            },
            {
              "label": "较难入渗",
              "value": 1
            }
          ]
        },
        {
          "key": "section",
          "label": "含水层显示",
          "min": 0,
          "max": 1,
          "step": 1,
          "unit": "",
          "options": [
            {
              "label": "隐藏",
              "value": 0
            },
            {
              "label": "显示",
              "value": 1
            }
          ]
        }
      ],
      "sharedApparatus": [
        "LabelBadge",
        "Polyline3D",
        "TerrainBlock",
        "LandformTerrainMesh"
      ]
    },
    {
      "id": "geo-ocean-currents",
      "sceneId": "geo-ocean-currents",
      "title": "洋流成因",
      "subject": "geography",
      "subjectZh": "地理",
      "stage": "high",
      "stageZh": "高中",
      "topic": "海水运动",
      "path": "./experiments/geography/geo-ocean-currents/index.js",
      "manifestPath": "./experiments/geography/geo-ocean-currents/manifest.json",
      "defaults": {
        "mode": 1,
        "drive": 75
      },
      "fields": [
        {
          "key": "mode",
          "label": "驱动机制",
          "min": 0,
          "max": 1,
          "step": 1,
          "unit": "",
          "options": [
            {
              "label": "风驱动",
              "value": 0
            },
            {
              "label": "密度差驱动",
              "value": 1
            }
          ]
        },
        {
          "key": "drive",
          "label": "驱动方向与强度",
          "min": -100,
          "max": 100,
          "step": 5,
          "unit": "%"
        }
      ],
      "sharedApparatus": [
        "LabelBadge",
        "ArrowVector",
        "Polyline3D",
        "WindFlowArrows",
        "TerrainBlock"
      ]
    },
    {
      "id": "geo-moon-phases",
      "sceneId": "geo-moon-phases",
      "title": "月相观测",
      "subject": "geography",
      "subjectZh": "地理",
      "stage": "high",
      "stageZh": "高中",
      "topic": "地球的宇宙环境",
      "path": "./experiments/geography/geo-moon-phases/index.js",
      "manifestPath": "./experiments/geography/geo-moon-phases/manifest.json",
      "defaults": {
        "angle": 136
      },
      "fields": [
        {
          "key": "angle",
          "label": "月球轨道位置",
          "min": 0,
          "max": 360,
          "step": 2,
          "unit": "°"
        }
      ],
      "sharedApparatus": [
        "LabelBadge",
        "ArrowVector",
        "Polyline3D",
        "SunSphere",
        "MoonSphere"
      ]
    },
    {
      "id": "high-phys-ticker",
      "sceneId": "high-phys-ticker",
      "title": "测量匀变速直线运动物体的加速度",
      "subject": "physics",
      "subjectZh": "物理",
      "stage": "high",
      "stageZh": "高中",
      "topic": "运动学",
      "path": "./experiments/physics/high-phys-ticker/index.js",
      "manifestPath": "./experiments/physics/high-phys-ticker/manifest.json",
      "defaults": {
        "angle": 7,
        "index": 8
      },
      "fields": [
        {
          "key": "angle",
          "label": "轨道倾角",
          "min": 2,
          "max": 9,
          "step": 1,
          "unit": "°"
        },
        {
          "key": "index",
          "label": "点迹序号",
          "min": 0,
          "max": 10,
          "step": 1,
          "unit": "× 0.10 s"
        }
      ],
      "sharedApparatus": [
        "ScaleRuler",
        "DynamicsCart",
        "TiltedRamp",
        "TickerTimer",
        "PaperTape",
        "SupportBracket",
        "LabBench",
        "PhysicsLabBench",
        "InstrumentSignPlate",
        "LabelBadge",
        "DraggableHandle",
        "OverlayPlot",
        "MetalBlock",
        "MachinedBlock",
        "CylinderRod",
        "MetalCylinder"
      ]
    },
    {
      "id": "high-phys-hooke",
      "sceneId": "high-phys-hooke",
      "title": "探究弹簧弹力与形变量的关系",
      "subject": "physics",
      "subjectZh": "物理",
      "stage": "high",
      "stageZh": "高中",
      "topic": "相互作用",
      "path": "./experiments/physics/high-phys-hooke/index.js",
      "manifestPath": "./experiments/physics/high-phys-hooke/manifest.json",
      "defaults": {
        "mass": 175,
        "stiffness": 25
      },
      "fields": [
        {
          "key": "mass",
          "label": "挂载质量",
          "min": 0,
          "max": 350,
          "step": 25,
          "unit": "g"
        },
        {
          "key": "stiffness",
          "label": "弹簧劲度系数",
          "min": 20,
          "max": 55,
          "step": 5,
          "unit": "N/m"
        }
      ],
      "sharedApparatus": [
        "InsulatedWire",
        "ScaleRuler",
        "BrassWeight",
        "LabBench",
        "PhysicsLabBench",
        "InstrumentSignPlate",
        "LabelBadge",
        "DraggableHandle",
        "OverlayPlot",
        "MetalBlock",
        "MachinedBlock",
        "CylinderRod"
      ]
    },
    {
      "id": "high-phys-newton",
      "sceneId": "high-phys-newton",
      "title": "探究加速度与物体受力、物体质量的关系",
      "subject": "physics",
      "subjectZh": "物理",
      "stage": "high",
      "stageZh": "高中",
      "topic": "牛顿运动定律",
      "path": "./experiments/physics/high-phys-newton/index.js",
      "manifestPath": "./experiments/physics/high-phys-newton/manifest.json",
      "defaults": {
        "force": 0.8,
        "mass": 0.75,
        "progress": 74
      },
      "fields": [
        {
          "key": "force",
          "label": "水平合力",
          "min": 0.2,
          "max": 1.5,
          "step": 0.05,
          "unit": "N"
        },
        {
          "key": "mass",
          "label": "小车与配重总质量",
          "min": 0.5,
          "max": 1.5,
          "step": 0.25,
          "unit": "kg"
        },
        {
          "key": "progress",
          "label": "观察进度",
          "min": 0,
          "max": 100,
          "step": 2,
          "unit": "%"
        }
      ],
      "sharedApparatus": [
        "ScaleRuler",
        "DynamicsCart",
        "TiltedRamp",
        "SupportBracket",
        "LabBench",
        "PhysicsLabBench",
        "InstrumentSignPlate",
        "LabelBadge",
        "DraggableHandle",
        "OverlayPlot",
        "LineArrow2D",
        "MetalBlock",
        "MachinedBlock",
        "CylinderRod",
        "MetalCylinder",
        "Polyline3D"
      ]
    },
    {
      "id": "high-phys-energy",
      "sceneId": "high-phys-energy",
      "title": "验证机械能守恒定律",
      "subject": "physics",
      "subjectZh": "物理",
      "stage": "high",
      "stageZh": "高中",
      "topic": "机械能",
      "path": "./experiments/physics/high-phys-energy/index.js",
      "manifestPath": "./experiments/physics/high-phys-energy/manifest.json",
      "defaults": {
        "height": 1.15,
        "mass": 0.25,
        "progress": 56
      },
      "fields": [
        {
          "key": "height",
          "label": "球心释放高度",
          "min": 0.35,
          "max": 1.3,
          "step": 0.05,
          "unit": "m"
        },
        {
          "key": "mass",
          "label": "钢球质量",
          "min": 0.1,
          "max": 0.4,
          "step": 0.05,
          "unit": "kg"
        },
        {
          "key": "progress",
          "label": "观察进度",
          "min": 0,
          "max": 100,
          "step": 2,
          "unit": "%"
        }
      ],
      "sharedApparatus": [
        "ScaleRuler",
        "LabBench",
        "PhysicsLabBench",
        "InstrumentSignPlate",
        "DraggableHandle",
        "OverlayPlot",
        "MetalBlock",
        "MachinedBlock",
        "CylinderRod",
        "MetalCylinder",
        "MetalSphere",
        "Polyline3D"
      ]
    },
    {
      "id": "high-phys-projectile",
      "sceneId": "high-phys-projectile",
      "title": "探究平抛运动的特点",
      "subject": "physics",
      "subjectZh": "物理",
      "stage": "high",
      "stageZh": "高中",
      "topic": "曲线运动",
      "path": "./experiments/physics/high-phys-projectile/index.js",
      "manifestPath": "./experiments/physics/high-phys-projectile/manifest.json",
      "defaults": {
        "height": 1.15,
        "speed": 4.2,
        "progress": 68
      },
      "fields": [
        {
          "key": "height",
          "label": "释放高度",
          "min": 0.5,
          "max": 1.3,
          "step": 0.05,
          "unit": "m"
        },
        {
          "key": "speed",
          "label": "水平初速度",
          "min": 1,
          "max": 5.7,
          "step": 0.1,
          "unit": "m/s"
        },
        {
          "key": "progress",
          "label": "观察进度",
          "min": 0,
          "max": 100,
          "step": 2,
          "unit": "%"
        }
      ],
      "sharedApparatus": [
        "ScaleRuler",
        "SupportBracket",
        "LabBench",
        "PhysicsLabBench",
        "LabelBadge",
        "DraggableHandle",
        "OverlayPlot",
        "MetalBlock",
        "MachinedBlock",
        "CylinderRod",
        "MetalCylinder",
        "MetalSphere",
        "Polyline3D",
        "ProjectileLauncher"
      ]
    },
    {
      "id": "high-phys-resistivity",
      "sceneId": "high-phys-resistivity",
      "title": "测量金属丝的电阻率",
      "subject": "physics",
      "subjectZh": "物理",
      "stage": "high",
      "stageZh": "高中",
      "topic": "直流电路",
      "path": "./experiments/physics/high-phys-resistivity/index.js",
      "manifestPath": "./experiments/physics/high-phys-resistivity/manifest.json",
      "defaults": {
        "material": 0,
        "length": 56,
        "diameter": 0.38,
        "current": 70
      },
      "fields": [
        {
          "key": "material",
          "label": "待测材料",
          "min": 0,
          "max": 2,
          "step": 1,
          "unit": "",
          "options": [
            {
              "label": "镍铬合金（示例）",
              "value": 0
            },
            {
              "label": "康铜（示例）",
              "value": 1
            },
            {
              "label": "不锈钢（示例）",
              "value": 2
            }
          ]
        },
        {
          "key": "length",
          "label": "两触点间距",
          "min": 20,
          "max": 80,
          "step": 1,
          "unit": "cm"
        },
        {
          "key": "diameter",
          "label": "金属丝直径",
          "min": 0.25,
          "max": 0.65,
          "step": 0.01,
          "unit": "mm"
        },
        {
          "key": "current",
          "label": "试验电流",
          "min": 30,
          "max": 100,
          "step": 5,
          "unit": "mA"
        }
      ],
      "sharedApparatus": [
        "CompactVoltmeter",
        "CompactAmmeter",
        "DCSourceBox",
        "Micrometer",
        "ResistanceWirePost",
        "InsulatedWire",
        "BindingPost",
        "ScaleRuler",
        "SupportBracket",
        "KnobWheel",
        "LabBench",
        "PhysicsLabBench",
        "InstrumentSignPlate",
        "LabelBadge",
        "DraggableHandle",
        "OverlayPlot",
        "MetalBlock",
        "MachinedBlock",
        "CylinderRod",
        "MetalCylinder"
      ]
    },
    {
      "id": "high-phys-emf",
      "sceneId": "high-phys-emf",
      "title": "测量电源的电动势和内阻",
      "subject": "physics",
      "subjectZh": "物理",
      "stage": "high",
      "stageZh": "高中",
      "topic": "闭合电路",
      "path": "./experiments/physics/high-phys-emf/index.js",
      "manifestPath": "./experiments/physics/high-phys-emf/manifest.json",
      "defaults": {
        "emf": 4.5,
        "internal": 1.2,
        "load": 6,
        "closed": 1
      },
      "fields": [
        {
          "key": "emf",
          "label": "电源设定 E",
          "min": 1.5,
          "max": 6,
          "step": 0.1,
          "unit": "V"
        },
        {
          "key": "internal",
          "label": "电源设定内阻",
          "min": 0.2,
          "max": 2.5,
          "step": 0.1,
          "unit": "Ω"
        },
        {
          "key": "load",
          "label": "外电阻",
          "min": 2,
          "max": 18,
          "step": 0.5,
          "unit": "Ω"
        },
        {
          "key": "closed",
          "label": "回路状态",
          "min": 0,
          "max": 1,
          "step": 1,
          "unit": "",
          "options": [
            {
              "label": "断开",
              "value": 0
            },
            {
              "label": "闭合",
              "value": 1
            }
          ]
        }
      ],
      "sharedApparatus": [
        "CompactVoltmeter",
        "CompactAmmeter",
        "DCSourceBox",
        "CompactSwitch",
        "SlidingRheostat",
        "InsulatedWire",
        "BindingPost",
        "SupportBracket",
        "KnobWheel",
        "LabBench",
        "PhysicsLabBench",
        "InstrumentSignPlate",
        "ActionButton",
        "DraggableHandle",
        "OverlayPlot",
        "MetalBlock",
        "MachinedBlock",
        "CylinderRod",
        "MetalCylinder"
      ]
    },
    {
      "id": "high-phys-induction",
      "sceneId": "high-phys-induction",
      "title": "探究产生感应电流的条件",
      "subject": "physics",
      "subjectZh": "物理",
      "stage": "high",
      "stageZh": "高中",
      "topic": "电磁感应",
      "path": "./experiments/physics/high-phys-induction/index.js",
      "manifestPath": "./experiments/physics/high-phys-induction/manifest.json",
      "defaults": {
        "distance": 18,
        "speed": -60,
        "turns": 360,
        "pole": 0,
        "closed": 1
      },
      "fields": [
        {
          "key": "distance",
          "label": "磁体与线圈中心距",
          "min": 6,
          "max": 40,
          "step": 1,
          "unit": "cm"
        },
        {
          "key": "speed",
          "label": "轴向速度（靠近为负）",
          "min": -90,
          "max": 90,
          "step": 5,
          "unit": "cm/s"
        },
        {
          "key": "turns",
          "label": "线圈匝数",
          "min": 90,
          "max": 450,
          "step": 45,
          "unit": "匝"
        },
        {
          "key": "pole",
          "label": "朝向线圈的磁极",
          "min": 0,
          "max": 1,
          "step": 1,
          "unit": "",
          "options": [
            {
              "label": "N 极",
              "value": 0
            },
            {
              "label": "S 极",
              "value": 1
            }
          ]
        },
        {
          "key": "closed",
          "label": "回路状态",
          "min": 0,
          "max": 1,
          "step": 1,
          "unit": "",
          "options": [
            {
              "label": "断开",
              "value": 0
            },
            {
              "label": "闭合",
              "value": 1
            }
          ]
        }
      ],
      "sharedApparatus": [
        "CompactSwitch",
        "SolenoidCoil",
        "BarMagnet",
        "InsulatedWire",
        "BindingPost",
        "LabBench",
        "PhysicsLabBench",
        "InstrumentSignPlate",
        "ActionButton",
        "DraggableHandle",
        "OverlayPlot",
        "MetalBlock",
        "MachinedBlock",
        "CylinderRod",
        "MetalCylinder",
        "Polyline3D"
      ]
    },
    {
      "id": "high-phys-momentum",
      "sceneId": "high-phys-momentum",
      "title": "验证动量守恒定律",
      "subject": "physics",
      "subjectZh": "物理",
      "stage": "high",
      "stageZh": "高中",
      "topic": "碰撞与动量",
      "path": "./experiments/physics/high-phys-momentum/index.js",
      "manifestPath": "./experiments/physics/high-phys-momentum/manifest.json",
      "defaults": {
        "m1": 0.65,
        "m2": 0.45,
        "u1": 1,
        "u2": -0.25,
        "restitution": 1,
        "progress": 26
      },
      "fields": [
        {
          "key": "m1",
          "label": "左车质量",
          "min": 0.35,
          "max": 0.85,
          "step": 0.05,
          "unit": "kg"
        },
        {
          "key": "m2",
          "label": "右车质量",
          "min": 0.35,
          "max": 0.85,
          "step": 0.05,
          "unit": "kg"
        },
        {
          "key": "u1",
          "label": "左车初速度",
          "min": 0.35,
          "max": 1.05,
          "step": 0.05,
          "unit": "m/s"
        },
        {
          "key": "u2",
          "label": "右车初速度",
          "min": -0.45,
          "max": 0.2,
          "step": 0.05,
          "unit": "m/s"
        },
        {
          "key": "restitution",
          "label": "恢复系数 e",
          "min": 0,
          "max": 1,
          "step": 0.1,
          "unit": ""
        },
        {
          "key": "progress",
          "label": "观察进度",
          "min": 0,
          "max": 100,
          "step": 2,
          "unit": "%"
        }
      ],
      "sharedApparatus": [
        "DynamicsCart",
        "TiltedRamp",
        "SupportBracket",
        "LabBench",
        "PhysicsLabBench",
        "InstrumentSignPlate",
        "ActionButton",
        "DraggableHandle",
        "OverlayPlot",
        "LineArrow2D",
        "MetalBlock",
        "MachinedBlock",
        "CylinderRod",
        "MetalCylinder",
        "Polyline3D"
      ]
    },
    {
      "id": "high-phys-interference",
      "sceneId": "high-phys-interference",
      "title": "用双缝干涉实验测量光的波长",
      "subject": "physics",
      "subjectZh": "物理",
      "stage": "high",
      "stageZh": "高中",
      "topic": "波动光学",
      "path": "./experiments/physics/high-phys-interference/index.js",
      "manifestPath": "./experiments/physics/high-phys-interference/manifest.json",
      "defaults": {
        "color": 0,
        "separation": 0.32,
        "length": 1.1,
        "order": 1,
        "reading": 2.18
      },
      "fields": [
        {
          "key": "color",
          "label": "激光颜色",
          "min": 0,
          "max": 2,
          "step": 1,
          "unit": "",
          "options": [
            {
              "label": "红光",
              "value": 0
            },
            {
              "label": "绿光",
              "value": 1
            },
            {
              "label": "蓝光",
              "value": 2
            }
          ]
        },
        {
          "key": "separation",
          "label": "双缝间距 d",
          "min": 0.28,
          "max": 0.58,
          "step": 0.02,
          "unit": "mm"
        },
        {
          "key": "length",
          "label": "双缝到光屏 L",
          "min": 0.6,
          "max": 1.4,
          "step": 0.05,
          "unit": "m"
        },
        {
          "key": "order",
          "label": "目标亮纹级次 n",
          "min": 1,
          "max": 3,
          "step": 1,
          "unit": "级"
        },
        {
          "key": "reading",
          "label": "游标距中央亮纹",
          "min": 0,
          "max": 10,
          "step": 0.01,
          "unit": "mm"
        }
      ],
      "sharedApparatus": [
        "ScaleRuler",
        "SupportBracket",
        "KnobWheel",
        "LabBench",
        "PhysicsLabBench",
        "InstrumentSignPlate",
        "LabelBadge",
        "DraggableHandle",
        "OverlayPlot",
        "MetalBlock",
        "MachinedBlock",
        "CylinderRod",
        "MetalCylinder",
        "Polyline3D",
        "DoubleSlitScreen",
        "InterferenceFringePlate",
        "OpticalSlideHolder"
      ]
    },
    {
      "id": "db16bd668937",
      "sceneId": "bio-plant-cell",
      "title": "植物细胞结构",
      "subject": "biology",
      "subjectZh": "生物",
      "stage": "junior",
      "stageZh": "初中",
      "topic": "细胞结构",
      "path": "./experiments/biology/bio-plant-cell/index.js",
      "manifestPath": "./experiments/biology/bio-plant-cell/manifest.json",
      "defaults": {
        "part": 0,
        "spread": 50
      },
      "fields": [
        {
          "key": "part",
          "label": "观察要点",
          "min": 0,
          "max": 5,
          "step": 1,
          "unit": "",
          "options": [
            {
              "value": 0,
              "label": "整体观察"
            },
            {
              "value": 1,
              "label": "细胞壁与细胞膜"
            },
            {
              "value": 2,
              "label": "细胞质"
            },
            {
              "value": 3,
              "label": "细胞核"
            },
            {
              "value": 4,
              "label": "中央液泡"
            },
            {
              "value": 5,
              "label": "叶绿体"
            }
          ]
        },
        {
          "key": "spread",
          "label": "观察展开量",
          "min": 0,
          "max": 100,
          "step": 5,
          "unit": "%"
        }
      ],
      "sharedApparatus": [
        "BioSpecimenBench",
        "LabelBadge",
        "ActionButton",
        "PlantCellModel",
        "BioVesselMesh"
      ]
    },
    {
      "id": "9d9f6dbbd667",
      "sceneId": "bio-animal-cell",
      "title": "动物细胞结构",
      "subject": "biology",
      "subjectZh": "生物",
      "stage": "junior",
      "stageZh": "初中",
      "topic": "细胞结构",
      "path": "./experiments/biology/bio-animal-cell/index.js",
      "manifestPath": "./experiments/biology/bio-animal-cell/manifest.json",
      "defaults": {
        "part": 0,
        "spread": 50
      },
      "fields": [
        {
          "key": "part",
          "label": "观察要点",
          "min": 0,
          "max": 5,
          "step": 1,
          "unit": "",
          "options": [
            {
              "value": 0,
              "label": "整体观察"
            },
            {
              "value": 1,
              "label": "细胞膜"
            },
            {
              "value": 2,
              "label": "细胞质"
            },
            {
              "value": 3,
              "label": "细胞核"
            },
            {
              "value": 4,
              "label": "线粒体"
            },
            {
              "value": 5,
              "label": "内膜系统"
            }
          ]
        },
        {
          "key": "spread",
          "label": "观察展开量",
          "min": 0,
          "max": 100,
          "step": 5,
          "unit": "%"
        }
      ],
      "sharedApparatus": [
        "BioSpecimenBench",
        "LabelBadge",
        "ActionButton",
        "AnimalCellModel",
        "BioVesselMesh"
      ]
    },
    {
      "id": "7a5205e87332",
      "sceneId": "bio-seed",
      "title": "观察种子的结构",
      "subject": "biology",
      "subjectZh": "生物",
      "stage": "junior",
      "stageZh": "初中",
      "topic": "植物器官与光合作用",
      "path": "./experiments/biology/bio-seed/index.js",
      "manifestPath": "./experiments/biology/bio-seed/manifest.json",
      "defaults": {
        "part": 0,
        "spread": 50,
        "kind": 0
      },
      "fields": [
        {
          "key": "part",
          "label": "观察要点",
          "min": 0,
          "max": 3,
          "step": 1,
          "unit": "",
          "options": [
            {
              "value": 0,
              "label": "整体观察"
            },
            {
              "value": 1,
              "label": "保护结构"
            },
            {
              "value": 2,
              "label": "储藏结构"
            },
            {
              "value": 3,
              "label": "胚"
            }
          ]
        },
        {
          "key": "spread",
          "label": "观察展开量",
          "min": 0,
          "max": 100,
          "step": 5,
          "unit": "%"
        },
        {
          "key": "kind",
          "label": "种子类型",
          "min": 0,
          "max": 1,
          "step": 1,
          "unit": "",
          "options": [
            {
              "value": 0,
              "label": "菜豆 · 双子叶"
            },
            {
              "value": 1,
              "label": "玉米 · 单子叶"
            }
          ]
        }
      ],
      "sharedApparatus": [
        "BioSpecimenBench",
        "LabelBadge",
        "ActionButton",
        "BioVesselMesh"
      ]
    },
    {
      "id": "40087c8b98cf",
      "sceneId": "bio-flower",
      "title": "观察桃花的结构",
      "subject": "biology",
      "subjectZh": "生物",
      "stage": "junior",
      "stageZh": "初中",
      "topic": "植物器官与光合作用",
      "path": "./experiments/biology/bio-flower/index.js",
      "manifestPath": "./experiments/biology/bio-flower/manifest.json",
      "defaults": {
        "part": 0,
        "spread": 50
      },
      "fields": [
        {
          "key": "part",
          "label": "观察要点",
          "min": 0,
          "max": 5,
          "step": 1,
          "unit": "",
          "options": [
            {
              "value": 0,
              "label": "整体观察"
            },
            {
              "value": 1,
              "label": "花萼"
            },
            {
              "value": 2,
              "label": "花冠"
            },
            {
              "value": 3,
              "label": "雄蕊"
            },
            {
              "value": 4,
              "label": "雌蕊"
            },
            {
              "value": 5,
              "label": "子房与胚珠"
            }
          ]
        },
        {
          "key": "spread",
          "label": "观察展开量",
          "min": 0,
          "max": 100,
          "step": 5,
          "unit": "%"
        }
      ],
      "sharedApparatus": [
        "BioSpecimenBench",
        "LabelBadge",
        "ActionButton",
        "CylinderRod",
        "BioVesselMesh",
        "BioFlowerModel"
      ]
    },
    {
      "id": "8b1dd335b34b",
      "sceneId": "bio-root-tip",
      "title": "根尖的结构",
      "subject": "biology",
      "subjectZh": "生物",
      "stage": "junior",
      "stageZh": "初中",
      "topic": "植物器官与光合作用",
      "path": "./experiments/biology/bio-root-tip/index.js",
      "manifestPath": "./experiments/biology/bio-root-tip/manifest.json",
      "defaults": {
        "part": 0,
        "spread": 0
      },
      "fields": [
        {
          "key": "part",
          "label": "观察要点",
          "min": 0,
          "max": 4,
          "step": 1,
          "unit": "",
          "options": [
            {
              "value": 0,
              "label": "整体观察"
            },
            {
              "value": 1,
              "label": "根冠"
            },
            {
              "value": 2,
              "label": "分生区"
            },
            {
              "value": 3,
              "label": "伸长区"
            },
            {
              "value": 4,
              "label": "成熟区"
            }
          ]
        },
        {
          "key": "spread",
          "label": "观察展开量",
          "min": 0,
          "max": 100,
          "step": 5,
          "unit": "%"
        }
      ],
      "sharedApparatus": [
        "BioSpecimenBench",
        "LabelBadge",
        "ActionButton",
        "BioVesselMesh",
        "BioRootTipModel"
      ]
    },
    {
      "id": "d52651d590fd",
      "sceneId": "bio-heart",
      "title": "心脏的结构和功能",
      "subject": "biology",
      "subjectZh": "生物",
      "stage": "junior",
      "stageZh": "初中",
      "topic": "人体结构与功能",
      "path": "./experiments/biology/bio-heart/index.js",
      "manifestPath": "./experiments/biology/bio-heart/manifest.json",
      "defaults": {
        "part": 0,
        "spread": 0
      },
      "fields": [
        {
          "key": "part",
          "label": "观察要点",
          "min": 0,
          "max": 4,
          "step": 1,
          "unit": "",
          "options": [
            {
              "value": 0,
              "label": "整体观察"
            },
            {
              "value": 1,
              "label": "右心房 → 右心室"
            },
            {
              "value": 2,
              "label": "右心室 → 肺"
            },
            {
              "value": 3,
              "label": "左心房 → 左心室"
            },
            {
              "value": 4,
              "label": "左心室 → 全身"
            }
          ]
        },
        {
          "key": "spread",
          "label": "观察展开量",
          "min": 0,
          "max": 100,
          "step": 5,
          "unit": "%"
        }
      ],
      "sharedApparatus": [
        "LabelBadge",
        "BioHeartModel"
      ]
    },
    {
      "id": "feb35b281a1f",
      "sceneId": "bio-kidney",
      "title": "肾脏结构及肾单位",
      "subject": "biology",
      "subjectZh": "生物",
      "stage": "junior",
      "stageZh": "初中",
      "topic": "人体结构与功能",
      "path": "./experiments/biology/bio-kidney/index.js",
      "manifestPath": "./experiments/biology/bio-kidney/manifest.json",
      "defaults": {
        "part": 0,
        "spread": 0
      },
      "fields": [
        {
          "key": "part",
          "label": "观察要点",
          "min": 0,
          "max": 4,
          "step": 1,
          "unit": "",
          "options": [
            {
              "value": 0,
              "label": "整体观察"
            },
            {
              "value": 1,
              "label": "皮质与髓质"
            },
            {
              "value": 2,
              "label": "肾小球与肾小囊"
            },
            {
              "value": 3,
              "label": "肾小管"
            },
            {
              "value": 4,
              "label": "集合管 → 肾盂"
            }
          ]
        },
        {
          "key": "spread",
          "label": "观察展开量",
          "min": 0,
          "max": 100,
          "step": 5,
          "unit": "%"
        }
      ],
      "sharedApparatus": [
        "LabelBadge",
        "BioKidneyModel"
      ]
    },
    {
      "id": "ce66a987b42a",
      "sceneId": "bio-eye",
      "title": "眼球的结构及视觉的形成",
      "subject": "biology",
      "subjectZh": "生物",
      "stage": "junior",
      "stageZh": "初中",
      "topic": "人体结构与功能",
      "path": "./experiments/biology/bio-eye/index.js",
      "manifestPath": "./experiments/biology/bio-eye/manifest.json",
      "defaults": {
        "part": 0,
        "spread": 0
      },
      "fields": [
        {
          "key": "part",
          "label": "观察要点",
          "min": 0,
          "max": 4,
          "step": 1,
          "unit": "",
          "options": [
            {
              "value": 0,
              "label": "整体观察"
            },
            {
              "value": 1,
              "label": "角膜与虹膜"
            },
            {
              "value": 2,
              "label": "晶状体"
            },
            {
              "value": 3,
              "label": "视网膜"
            },
            {
              "value": 4,
              "label": "视神经"
            }
          ]
        },
        {
          "key": "spread",
          "label": "观察展开量",
          "min": 0,
          "max": 100,
          "step": 5,
          "unit": "%"
        }
      ],
      "sharedApparatus": [
        "LabelBadge",
        "Polyline3D",
        "BioEyeModel"
      ]
    },
    {
      "id": "e39fb7b2215b",
      "sceneId": "bio-ear",
      "title": "耳的结构及听觉的形成",
      "subject": "biology",
      "subjectZh": "生物",
      "stage": "junior",
      "stageZh": "初中",
      "topic": "人体结构与功能",
      "path": "./experiments/biology/bio-ear/index.js",
      "manifestPath": "./experiments/biology/bio-ear/manifest.json",
      "defaults": {
        "part": 0,
        "spread": 0
      },
      "fields": [
        {
          "key": "part",
          "label": "观察要点",
          "min": 0,
          "max": 4,
          "step": 1,
          "unit": "",
          "options": [
            {
              "value": 0,
              "label": "整体观察"
            },
            {
              "value": 1,
              "label": "外耳与鼓膜"
            },
            {
              "value": 2,
              "label": "听小骨"
            },
            {
              "value": 3,
              "label": "耳蜗"
            },
            {
              "value": 4,
              "label": "听神经"
            }
          ]
        },
        {
          "key": "spread",
          "label": "观察展开量",
          "min": 0,
          "max": 100,
          "step": 5,
          "unit": "%"
        }
      ],
      "sharedApparatus": [
        "LabelBadge",
        "BioEarModel"
      ]
    },
    {
      "id": "338280420778",
      "sceneId": "bio-joint",
      "title": "关节的结构",
      "subject": "biology",
      "subjectZh": "生物",
      "stage": "junior",
      "stageZh": "初中",
      "topic": "人体结构与功能",
      "path": "./experiments/biology/bio-joint/index.js",
      "manifestPath": "./experiments/biology/bio-joint/manifest.json",
      "defaults": {
        "part": 0,
        "spread": 0,
        "angle": 0
      },
      "fields": [
        {
          "key": "part",
          "label": "观察要点",
          "min": 0,
          "max": 4,
          "step": 1,
          "unit": "",
          "options": [
            {
              "value": 0,
              "label": "整体观察"
            },
            {
              "value": 1,
              "label": "关节面与软骨"
            },
            {
              "value": 2,
              "label": "关节囊"
            },
            {
              "value": 3,
              "label": "关节腔"
            },
            {
              "value": 4,
              "label": "韧带"
            }
          ]
        },
        {
          "key": "spread",
          "label": "观察展开量",
          "min": 0,
          "max": 100,
          "step": 5,
          "unit": "%"
        },
        {
          "key": "angle",
          "label": "膝关节屈曲角",
          "min": 0,
          "max": 60,
          "step": 5,
          "unit": "°（示意）"
        }
      ],
      "sharedApparatus": [
        "LabelBadge",
        "BioJointModel"
      ]
    },
    {
      "id": "8ae799446380",
      "sceneId": "bio-prokaryote",
      "title": "原核细胞的结构",
      "subject": "biology",
      "subjectZh": "生物",
      "stage": "high",
      "stageZh": "高中",
      "topic": "细胞结构与生命活动",
      "path": "./experiments/biology/bio-prokaryote/index.js",
      "manifestPath": "./experiments/biology/bio-prokaryote/manifest.json",
      "defaults": {
        "part": 0,
        "spread": 0
      },
      "fields": [
        {
          "key": "part",
          "label": "观察要点",
          "min": 0,
          "max": 4,
          "step": 1,
          "unit": "",
          "options": [
            {
              "value": 0,
              "label": "整体观察"
            },
            {
              "value": 1,
              "label": "细胞包被"
            },
            {
              "value": 2,
              "label": "拟核"
            },
            {
              "value": 3,
              "label": "核糖体"
            },
            {
              "value": 4,
              "label": "鞭毛与菌毛"
            }
          ]
        },
        {
          "key": "spread",
          "label": "观察展开量",
          "min": 0,
          "max": 100,
          "step": 5,
          "unit": "%"
        }
      ],
      "sharedApparatus": [
        "LabelBadge",
        "BioProkaryoteModel"
      ]
    },
    {
      "id": "9cb49bb46a4d",
      "sceneId": "bio-membrane",
      "title": "生物膜的流动镶嵌模型",
      "subject": "biology",
      "subjectZh": "生物",
      "stage": "high",
      "stageZh": "高中",
      "topic": "细胞结构与生命活动",
      "path": "./experiments/biology/bio-membrane/index.js",
      "manifestPath": "./experiments/biology/bio-membrane/manifest.json",
      "defaults": {
        "part": 0,
        "position": 0
      },
      "fields": [
        {
          "key": "part",
          "label": "观察要点",
          "min": 0,
          "max": 3,
          "step": 1,
          "unit": "",
          "options": [
            {
              "value": 0,
              "label": "整体观察"
            },
            {
              "value": 1,
              "label": "磷脂双分子层"
            },
            {
              "value": 2,
              "label": "膜蛋白"
            },
            {
              "value": 3,
              "label": "细胞表面糖链"
            }
          ]
        },
        {
          "key": "position",
          "label": "膜蛋白侧向位置",
          "min": -80,
          "max": 80,
          "step": 10,
          "unit": "%示意行程"
        }
      ],
      "sharedApparatus": [
        "BioSpecimenBench",
        "LabelBadge",
        "BioVesselMesh",
        "BioMembraneModel"
      ]
    },
    {
      "id": "3f128cf14d8b",
      "sceneId": "bio-mitosis",
      "title": "有丝分裂中的染色体变化",
      "subject": "biology",
      "subjectZh": "生物",
      "stage": "high",
      "stageZh": "高中",
      "topic": "细胞增殖",
      "path": "./experiments/biology/bio-mitosis/index.js",
      "manifestPath": "./experiments/biology/bio-mitosis/manifest.json",
      "defaults": {
        "stage": 0
      },
      "fields": [
        {
          "key": "stage",
          "label": "分步观察",
          "min": 0,
          "max": 3,
          "step": 1,
          "unit": "",
          "options": [
            {
              "value": 0,
              "label": "复制后前期"
            },
            {
              "value": 1,
              "label": "中期"
            },
            {
              "value": 2,
              "label": "后期"
            },
            {
              "value": 3,
              "label": "胞质分裂完成"
            }
          ]
        }
      ],
      "sharedApparatus": [
        "BioSpecimenBench",
        "LabelBadge",
        "MitosisChromosomeStage",
        "BioVesselMesh"
      ]
    },
    {
      "id": "c7dbd656dca5",
      "sceneId": "bio-meiosis",
      "title": "减数分裂中的染色体分离",
      "subject": "biology",
      "subjectZh": "生物",
      "stage": "high",
      "stageZh": "高中",
      "topic": "细胞增殖",
      "path": "./experiments/biology/bio-meiosis/index.js",
      "manifestPath": "./experiments/biology/bio-meiosis/manifest.json",
      "defaults": {
        "stage": 0
      },
      "fields": [
        {
          "key": "stage",
          "label": "分步观察",
          "min": 0,
          "max": 4,
          "step": 1,
          "unit": "",
          "options": [
            {
              "value": 0,
              "label": "联会 / 中期Ⅰ"
            },
            {
              "value": 1,
              "label": "后期Ⅰ"
            },
            {
              "value": 2,
              "label": "第一次分裂完成"
            },
            {
              "value": 3,
              "label": "后期Ⅱ"
            },
            {
              "value": 4,
              "label": "第二次分裂完成"
            }
          ]
        }
      ],
      "sharedApparatus": [
        "BioSpecimenBench",
        "LabelBadge",
        "MeiosisChromosomeStage",
        "BioVesselMesh"
      ]
    },
    {
      "id": "90e6037b1bf8",
      "sceneId": "bio-dna-replication",
      "title": "DNA分子的复制",
      "subject": "biology",
      "subjectZh": "生物",
      "stage": "high",
      "stageZh": "高中",
      "topic": "遗传信息与分子技术",
      "path": "./experiments/biology/bio-dna-replication/index.js",
      "manifestPath": "./experiments/biology/bio-dna-replication/manifest.json",
      "defaults": {
        "stage": 0
      },
      "fields": [
        {
          "key": "stage",
          "label": "分步观察",
          "min": 0,
          "max": 2,
          "step": 1,
          "unit": "",
          "options": [
            {
              "value": 0,
              "label": "解旋与模板暴露"
            },
            {
              "value": 1,
              "label": "互补链合成"
            },
            {
              "value": 2,
              "label": "两条子代DNA"
            }
          ]
        }
      ],
      "sharedApparatus": [
        "BioSpecimenBench",
        "LabelBadge",
        "LineArrow2D",
        "Polyline3D",
        "BioVesselMesh",
        "BioDNAModel"
      ]
    },
    {
      "id": "e44fe924c980",
      "sceneId": "bio-protein",
      "title": "基因指导蛋白质合成",
      "subject": "biology",
      "subjectZh": "生物",
      "stage": "high",
      "stageZh": "高中",
      "topic": "遗传信息与分子技术",
      "path": "./experiments/biology/bio-protein/index.js",
      "manifestPath": "./experiments/biology/bio-protein/manifest.json",
      "defaults": {
        "stage": 0,
        "codon": 0
      },
      "fields": [
        {
          "key": "stage",
          "label": "分步观察",
          "min": 0,
          "max": 2,
          "step": 1,
          "unit": "",
          "options": [
            {
              "value": 0,
              "label": "细胞核内转录"
            },
            {
              "value": 1,
              "label": "mRNA输出"
            },
            {
              "value": 2,
              "label": "核糖体翻译"
            }
          ]
        },
        {
          "key": "codon",
          "label": "翻译读码位置",
          "min": 0,
          "max": 4,
          "step": 1,
          "unit": "",
          "options": [
            {
              "value": 0,
              "label": "AUG · Met"
            },
            {
              "value": 1,
              "label": "GCU · Ala"
            },
            {
              "value": 2,
              "label": "UUU · Phe"
            },
            {
              "value": 3,
              "label": "UAA · 终止"
            },
            {
              "value": 4,
              "label": "释放肽链"
            }
          ]
        }
      ],
      "sharedApparatus": [
        "BioSpecimenBench",
        "LabelBadge",
        "BioVesselMesh",
        "BioRibosomeTranslation"
      ]
    },
    {
      "id": "0fe9686da6c9",
      "sceneId": "bio-plasmolysis",
      "title": "观察洋葱表皮细胞的质壁分离与复原",
      "subject": "biology",
      "subjectZh": "生物",
      "stage": "high",
      "stageZh": "高中",
      "topic": "细胞结构与生命活动",
      "path": "./experiments/biology/bio-plasmolysis/index.js",
      "manifestPath": "./experiments/biology/bio-plasmolysis/manifest.json",
      "defaults": {
        "stage": 0,
        "alive": 1
      },
      "fields": [
        {
          "key": "stage",
          "label": "分步观察",
          "min": 0,
          "max": 2,
          "step": 1,
          "unit": "",
          "options": [
            {
              "value": 0,
              "label": "清水中的活细胞"
            },
            {
              "value": 1,
              "label": "适宜高渗蔗糖液"
            },
            {
              "value": 2,
              "label": "及时换清水"
            }
          ]
        },
        {
          "key": "alive",
          "label": "细胞状态",
          "min": 0,
          "max": 1,
          "step": 1,
          "unit": "",
          "options": [
            {
              "value": 0,
              "label": "已失活"
            },
            {
              "value": 1,
              "label": "仍存活 · 处理可逆"
            }
          ]
        }
      ],
      "sharedApparatus": [
        "BioSpecimenBench",
        "LabelBadge",
        "BioVesselMesh"
      ]
    },
    {
      "id": "dbb8b55ecd87",
      "sceneId": "bio-pigments",
      "title": "绿叶中色素的提取和分离",
      "subject": "biology",
      "subjectZh": "生物",
      "stage": "high",
      "stageZh": "高中",
      "topic": "细胞结构与生命活动",
      "path": "./experiments/biology/bio-pigments/index.js",
      "manifestPath": "./experiments/biology/bio-pigments/manifest.json",
      "defaults": {
        "stage": 0,
        "submerged": 0
      },
      "fields": [
        {
          "key": "stage",
          "label": "分步观察",
          "min": 0,
          "max": 2,
          "step": 1,
          "unit": "",
          "options": [
            {
              "value": 0,
              "label": "研磨与提取"
            },
            {
              "value": 1,
              "label": "点样与装置"
            },
            {
              "value": 2,
              "label": "展开与分离"
            }
          ]
        },
        {
          "key": "submerged",
          "label": "起始线与液面",
          "min": 0,
          "max": 1,
          "step": 1,
          "unit": "",
          "options": [
            {
              "value": 0,
              "label": "起始线高于液面"
            },
            {
              "value": 1,
              "label": "起始线被液面淹没"
            }
          ]
        }
      ],
      "sharedApparatus": [
        "GlassVessel",
        "DropperPipette",
        "ReagentBottle",
        "LiquidFill",
        "BioSpecimenBench",
        "BottleLabel",
        "LabelBadge",
        "CylinderRod",
        "Polyline3D",
        "BioVesselMesh",
        "ChromatographyJarSetup"
      ]
    },
    {
      "id": "1d61682ac7e3",
      "sceneId": "bio-pcr",
      "title": "PCR扩增",
      "subject": "biology",
      "subjectZh": "生物",
      "stage": "high",
      "stageZh": "高中",
      "topic": "遗传信息与分子技术",
      "path": "./experiments/biology/bio-pcr/index.js",
      "manifestPath": "./experiments/biology/bio-pcr/manifest.json",
      "defaults": {
        "stage": 0,
        "cycles": 3,
        "primers": 1
      },
      "fields": [
        {
          "key": "stage",
          "label": "分步观察",
          "min": 0,
          "max": 2,
          "step": 1,
          "unit": "",
          "options": [
            {
              "value": 0,
              "label": "变性"
            },
            {
              "value": 1,
              "label": "退火"
            },
            {
              "value": 2,
              "label": "延伸"
            }
          ]
        },
        {
          "key": "cycles",
          "label": "已完成循环数（理论）",
          "min": 0,
          "max": 15,
          "step": 1,
          "unit": "次"
        },
        {
          "key": "primers",
          "label": "引物条件",
          "min": 0,
          "max": 1,
          "step": 1,
          "unit": "",
          "options": [
            {
              "value": 0,
              "label": "缺少引物"
            },
            {
              "value": 1,
              "label": "两种适配引物齐全"
            }
          ]
        }
      ],
      "sharedApparatus": [
        "BioSpecimenBench",
        "LabelBadge",
        "LineArrow2D",
        "Polyline3D",
        "BioVesselMesh",
        "BioPCRCycler"
      ]
    },
    {
      "id": "edcb47500c64",
      "sceneId": "bio-red-cell",
      "title": "观察红细胞的吸水和失水",
      "subject": "biology",
      "subjectZh": "生物",
      "stage": "high",
      "stageZh": "高中",
      "topic": "细胞结构与生命活动",
      "path": "./experiments/biology/bio-red-cell/index.js",
      "manifestPath": "./experiments/biology/bio-red-cell/manifest.json",
      "defaults": {
        "tonicity": 0,
        "exposure": 0
      },
      "fields": [
        {
          "key": "tonicity",
          "label": "外液相对张力",
          "min": 0,
          "max": 2,
          "step": 1,
          "unit": "",
          "options": [
            {
              "value": 0,
              "label": "等渗"
            },
            {
              "value": 1,
              "label": "高渗"
            },
            {
              "value": 2,
              "label": "低渗"
            }
          ]
        },
        {
          "key": "exposure",
          "label": "低渗处理观察点",
          "min": 0,
          "max": 1,
          "step": 1,
          "unit": "",
          "options": [
            {
              "value": 0,
              "label": "吸水膨胀阶段"
            },
            {
              "value": 1,
              "label": "足够低渗 / 时间导致溶血"
            }
          ]
        }
      ],
      "sharedApparatus": [
        "BioSpecimenBench",
        "LabelBadge",
        "LineArrow2D",
        "Polyline3D",
        "BioVesselMesh"
      ]
    },
    {
      "id": "52a6270659ee",
      "sceneId": "chem-hydrogen-peroxide",
      "title": "探究二氧化锰对过氧化氢分解的催化作用",
      "subject": "chemistry",
      "subjectZh": "化学",
      "stage": "junior",
      "stageZh": "初中",
      "topic": "空气与气体",
      "path": "./experiments/chemistry/chem-hydrogen-peroxide/index.js",
      "manifestPath": "./experiments/chemistry/chem-hydrogen-peroxide/manifest.json",
      "defaults": {
        "solution": 3,
        "percent": 3,
        "catalyst": 1,
        "contact": 1
      },
      "fields": [
        {
          "key": "solution",
          "label": "H₂O₂溶液质量",
          "min": 1,
          "max": 5,
          "step": 1,
          "unit": "g"
        },
        {
          "key": "percent",
          "label": "H₂O₂质量分数",
          "min": 1,
          "max": 6,
          "step": 1,
          "unit": "%"
        },
        {
          "key": "catalyst",
          "label": "MnO₂催化剂",
          "min": 0,
          "max": 1,
          "step": 1,
          "unit": "",
          "options": [
            {
              "label": "无 / 否",
              "value": 0
            },
            {
              "label": "有 / 是",
              "value": 1
            }
          ]
        },
        {
          "key": "contact",
          "label": "催化剂接触溶液",
          "min": 0,
          "max": 1,
          "step": 1,
          "unit": "",
          "options": [
            {
              "label": "无 / 否",
              "value": 0
            },
            {
              "label": "有 / 是",
              "value": 1
            }
          ]
        }
      ],
      "sharedApparatus": [
        "GlassVessel",
        "ConicalFlask",
        "GraduatedSyringe",
        "GlassTube",
        "RubberStopper",
        "ReagentBottle",
        "ChemStand",
        "TestTubeClamp",
        "SolidHeap",
        "ParticleCloud",
        "LabBench",
        "ChemLabBench",
        "BottleLabel",
        "LabelBadge",
        "ActionButton",
        "MetalBlock",
        "CylinderRod"
      ]
    },
    {
      "id": "dd1ea554925f",
      "sceneId": "chem-oxygen-support",
      "title": "氧气的助燃性",
      "subject": "chemistry",
      "subjectZh": "化学",
      "stage": "junior",
      "stageZh": "初中",
      "topic": "空气与气体",
      "path": "./experiments/chemistry/chem-oxygen-support/index.js",
      "manifestPath": "./experiments/chemistry/chem-oxygen-support/manifest.json",
      "defaults": {
        "gas": 1,
        "splint": 1,
        "insert": 1
      },
      "fields": [
        {
          "key": "gas",
          "label": "瓶内气体",
          "min": 0,
          "max": 2,
          "step": 1,
          "unit": "",
          "options": [
            {
              "label": "空气",
              "value": 0
            },
            {
              "label": "氧气",
              "value": 1
            },
            {
              "label": "二氧化碳",
              "value": 2
            }
          ]
        },
        {
          "key": "splint",
          "label": "木条初态",
          "min": 0,
          "max": 2,
          "step": 1,
          "unit": "",
          "options": [
            {
              "label": "冷木条",
              "value": 0
            },
            {
              "label": "带火星木条",
              "value": 1
            },
            {
              "label": "已燃木条",
              "value": 2
            }
          ]
        },
        {
          "key": "insert",
          "label": "进入瓶内",
          "min": 0,
          "max": 1,
          "step": 1,
          "unit": "",
          "options": [
            {
              "label": "无 / 否",
              "value": 0
            },
            {
              "label": "有 / 是",
              "value": 1
            }
          ]
        }
      ],
      "sharedApparatus": [
        "Flame",
        "GlassVessel",
        "ReagentBottle",
        "ChemStand",
        "TestTubeClamp",
        "LabBench",
        "ChemLabBench",
        "BottleLabel",
        "LabelBadge",
        "ActionButton",
        "MetalBlock",
        "CylinderRod"
      ]
    },
    {
      "id": "5d7a4bb96dde",
      "sceneId": "chem-water-hardness",
      "title": "用肥皂水区分软水和硬水",
      "subject": "chemistry",
      "subjectZh": "化学",
      "stage": "junior",
      "stageZh": "初中",
      "topic": "水、溶液与结晶",
      "path": "./experiments/chemistry/chem-water-hardness/index.js",
      "manifestPath": "./experiments/chemistry/chem-water-hardness/manifest.json",
      "defaults": {
        "sample": 1,
        "boiled": 0,
        "soap": 1,
        "shake": 1
      },
      "fields": [
        {
          "key": "sample",
          "label": "待检水样",
          "min": 0,
          "max": 2,
          "step": 1,
          "unit": "",
          "options": [
            {
              "label": "软水对照",
              "value": 0
            },
            {
              "label": "Ca(HCO₃)₂暂时硬水",
              "value": 1
            },
            {
              "label": "MgSO₄永久硬水",
              "value": 2
            }
          ]
        },
        {
          "key": "boiled",
          "label": "已煮沸冷却并分离沉淀",
          "min": 0,
          "max": 1,
          "step": 1,
          "unit": "",
          "options": [
            {
              "label": "无 / 否",
              "value": 0
            },
            {
              "label": "有 / 是",
              "value": 1
            }
          ]
        },
        {
          "key": "soap",
          "label": "加入皂液",
          "min": 0,
          "max": 2,
          "step": 1,
          "unit": "",
          "options": [
            {
              "label": "未加入",
              "value": 0
            },
            {
              "label": "同量少量皂液",
              "value": 1
            },
            {
              "label": "超过耗皂量的过量皂液",
              "value": 2
            }
          ]
        },
        {
          "key": "shake",
          "label": "相同条件振荡",
          "min": 0,
          "max": 1,
          "step": 1,
          "unit": "",
          "options": [
            {
              "label": "无 / 否",
              "value": 0
            },
            {
              "label": "有 / 是",
              "value": 1
            }
          ]
        }
      ],
      "sharedApparatus": [
        "GlassVessel",
        "DropperPipette",
        "RubberStopper",
        "ReagentBottle",
        "ChemStand",
        "TestTubeClamp",
        "LiquidFill",
        "SolidHeap",
        "LabBench",
        "ChemLabBench",
        "BottleLabel",
        "LabelBadge",
        "ActionButton",
        "MetalBlock",
        "CylinderRod",
        "SoapFoamColumn"
      ]
    },
    {
      "id": "13df4ac3caf7",
      "sceneId": "chem-simple-distillation",
      "title": "用简易装置制取蒸馏水",
      "subject": "chemistry",
      "subjectZh": "化学",
      "stage": "junior",
      "stageZh": "初中",
      "topic": "水、溶液与结晶",
      "path": "./experiments/chemistry/chem-simple-distillation/index.js",
      "manifestPath": "./experiments/chemistry/chem-simple-distillation/manifest.json",
      "defaults": {
        "water": 80,
        "salt": 2,
        "fraction": 20,
        "cool": 1,
        "heat": 1
      },
      "fields": [
        {
          "key": "water",
          "label": "初始水质量",
          "min": 40,
          "max": 100,
          "step": 10,
          "unit": "g"
        },
        {
          "key": "salt",
          "label": "初始NaCl质量",
          "min": 1,
          "max": 4,
          "step": 1,
          "unit": "g"
        },
        {
          "key": "fraction",
          "label": "指定蒸出初始水比例",
          "min": 10,
          "max": 40,
          "step": 10,
          "unit": "%"
        },
        {
          "key": "cool",
          "label": "冷却装置工作",
          "min": 0,
          "max": 1,
          "step": 1,
          "unit": "",
          "options": [
            {
              "label": "无 / 否",
              "value": 0
            },
            {
              "label": "有 / 是",
              "value": 1
            }
          ]
        },
        {
          "key": "heat",
          "label": "加热",
          "min": 0,
          "max": 1,
          "step": 1,
          "unit": "",
          "options": [
            {
              "label": "无 / 否",
              "value": 0
            },
            {
              "label": "有 / 是",
              "value": 1
            }
          ]
        }
      ],
      "sharedApparatus": [
        "HotPlateHeater",
        "GlassVessel",
        "DistillationFlask",
        "GraduatedCylinder",
        "GlassTube",
        "RubberStopper",
        "ChemStand",
        "TestTubeClamp",
        "LiquidFill",
        "ParticleCloud",
        "VaporStream",
        "LabBench",
        "ChemLabBench",
        "LabelBadge",
        "ActionButton",
        "LineArrow2D",
        "MetalBlock",
        "CylinderRod",
        "Polyline3D"
      ]
    },
    {
      "id": "a41377fab21f",
      "sceneId": "chem-distillation-apparatus",
      "title": "蒸馏装置中的冷凝与测温",
      "subject": "chemistry",
      "subjectZh": "化学",
      "stage": "junior",
      "stageZh": "初中",
      "topic": "水、溶液与结晶",
      "path": "./experiments/chemistry/chem-distillation-apparatus/index.js",
      "manifestPath": "./experiments/chemistry/chem-distillation-apparatus/manifest.json",
      "defaults": {
        "water": 80,
        "salt": 2,
        "fraction": 20,
        "cool": 1,
        "heat": 1,
        "thermometer": 1
      },
      "fields": [
        {
          "key": "water",
          "label": "初始水质量",
          "min": 40,
          "max": 100,
          "step": 10,
          "unit": "g"
        },
        {
          "key": "salt",
          "label": "初始NaCl质量",
          "min": 1,
          "max": 4,
          "step": 1,
          "unit": "g"
        },
        {
          "key": "fraction",
          "label": "指定蒸出初始水比例",
          "min": 10,
          "max": 40,
          "step": 10,
          "unit": "%"
        },
        {
          "key": "cool",
          "label": "冷却装置工作",
          "min": 0,
          "max": 1,
          "step": 1,
          "unit": "",
          "options": [
            {
              "label": "无 / 否",
              "value": 0
            },
            {
              "label": "有 / 是",
              "value": 1
            }
          ]
        },
        {
          "key": "heat",
          "label": "加热",
          "min": 0,
          "max": 1,
          "step": 1,
          "unit": "",
          "options": [
            {
              "label": "无 / 否",
              "value": 0
            },
            {
              "label": "有 / 是",
              "value": 1
            }
          ]
        },
        {
          "key": "thermometer",
          "label": "温度计感温端位置",
          "min": 0,
          "max": 2,
          "step": 1,
          "unit": "",
          "options": [
            {
              "label": "浸入源液",
              "value": 0
            },
            {
              "label": "蒸气出口支管处",
              "value": 1
            },
            {
              "label": "高于蒸气通道",
              "value": 2
            }
          ]
        }
      ],
      "sharedApparatus": [
        "HotPlateHeater",
        "GlassVessel",
        "DistillationFlask",
        "GraduatedCylinder",
        "LiebigCondenser",
        "Thermometer",
        "GlassTube",
        "RubberStopper",
        "ChemStand",
        "TestTubeClamp",
        "LiquidFill",
        "ParticleCloud",
        "VaporStream",
        "LabBench",
        "ChemLabBench",
        "LabelBadge",
        "ActionButton",
        "LineArrow2D",
        "MetalBlock",
        "CylinderRod",
        "Polyline3D"
      ]
    },
    {
      "id": "2e5aca0bdad3",
      "sceneId": "chem-co2-fountain",
      "title": "碱液吸收二氧化碳形成喷泉",
      "subject": "chemistry",
      "subjectZh": "化学",
      "stage": "junior",
      "stageZh": "初中",
      "topic": "空气与气体",
      "path": "./experiments/chemistry/chem-co2-fountain/index.js",
      "manifestPath": "./experiments/chemistry/chem-co2-fountain/manifest.json",
      "defaults": {
        "absorbent": 1,
        "sealed": 1,
        "trigger": 1
      },
      "fields": [
        {
          "key": "absorbent",
          "label": "吸收液",
          "min": 0,
          "max": 1,
          "step": 1,
          "unit": "",
          "options": [
            {
              "label": "清水对照",
              "value": 0
            },
            {
              "label": "足量NaOH溶液",
              "value": 1
            }
          ]
        },
        {
          "key": "sealed",
          "label": "密封",
          "min": 0,
          "max": 1,
          "step": 1,
          "unit": "",
          "options": [
            {
              "label": "无 / 否",
              "value": 0
            },
            {
              "label": "有 / 是",
              "value": 1
            }
          ]
        },
        {
          "key": "trigger",
          "label": "起始注液",
          "min": 0,
          "max": 1,
          "step": 1,
          "unit": "",
          "options": [
            {
              "label": "无 / 否",
              "value": 0
            },
            {
              "label": "有 / 是",
              "value": 1
            }
          ]
        }
      ],
      "sharedApparatus": [
        "GlassVessel",
        "GasJar",
        "DropperPipette",
        "GlassTube",
        "RubberStopper",
        "ReagentBottle",
        "ChemStand",
        "TestTubeClamp",
        "LiquidFill",
        "ParticleCloud",
        "LabBench",
        "ChemLabBench",
        "BottleLabel",
        "LabelBadge",
        "ActionButton",
        "LineArrow2D",
        "MetalBlock",
        "CylinderRod",
        "Polyline3D"
      ]
    },
    {
      "id": "275ea02d52f3",
      "sceneId": "chem-carbon-sulfuric",
      "title": "碳与浓硫酸反应的产物检验",
      "subject": "chemistry",
      "subjectZh": "化学",
      "stage": "junior",
      "stageZh": "初中",
      "topic": "金属与氧化还原",
      "path": "./experiments/chemistry/chem-carbon-sulfuric/index.js",
      "manifestPath": "./experiments/chemistry/chem-carbon-sulfuric/manifest.json",
      "defaults": {
        "carbon": 0.06,
        "concentrated": 1,
        "heat": 1
      },
      "fields": [
        {
          "key": "carbon",
          "label": "碳初始质量",
          "min": 0.012,
          "max": 0.12,
          "step": 0.012,
          "unit": "g"
        },
        {
          "key": "concentrated",
          "label": "使用浓硫酸",
          "min": 0,
          "max": 1,
          "step": 1,
          "unit": "",
          "options": [
            {
              "label": "无 / 否",
              "value": 0
            },
            {
              "label": "有 / 是",
              "value": 1
            }
          ]
        },
        {
          "key": "heat",
          "label": "加热",
          "min": 0,
          "max": 1,
          "step": 1,
          "unit": "",
          "options": [
            {
              "label": "无 / 否",
              "value": 0
            },
            {
              "label": "有 / 是",
              "value": 1
            }
          ]
        }
      ],
      "sharedApparatus": [
        "AlcoholLamp",
        "Flame",
        "GlassVessel",
        "ConicalFlask",
        "GlassTube",
        "RubberStopper",
        "ReagentBottle",
        "ChemStand",
        "TestTubeClamp",
        "LiquidFill",
        "SolidHeap",
        "ParticleCloud",
        "LabBench",
        "ChemLabBench",
        "BottleLabel",
        "LabelBadge",
        "ActionButton",
        "MetalBlock",
        "CylinderRod"
      ]
    },
    {
      "id": "a9ed916848ae",
      "sceneId": "chem-barium-neutralization",
      "title": "硫酸与氢氧化钡反应中的中和与沉淀",
      "subject": "chemistry",
      "subjectZh": "化学",
      "stage": "junior",
      "stageZh": "初中",
      "topic": "酸碱盐与离子检验",
      "path": "./experiments/chemistry/chem-barium-neutralization/index.js",
      "manifestPath": "./experiments/chemistry/chem-barium-neutralization/manifest.json",
      "defaults": {
        "base": 1,
        "acid": 1
      },
      "fields": [
        {
          "key": "base",
          "label": "初始Ba(OH)₂",
          "min": 0.5,
          "max": 2,
          "step": 0.5,
          "unit": "mmol"
        },
        {
          "key": "acid",
          "label": "总滴入H₂SO₄",
          "min": 0,
          "max": 4,
          "step": 0.5,
          "unit": "mmol"
        }
      ],
      "sharedApparatus": [
        "GlassVessel",
        "ReactionBeaker",
        "GraduatedCylinder",
        "GlassTube",
        "ChemStand",
        "TestTubeClamp",
        "LiquidFill",
        "SolidHeap",
        "LabBench",
        "ChemLabBench",
        "BottleLabel",
        "LabelBadge",
        "ActionButton",
        "MetalBlock",
        "CylinderRod"
      ]
    },
    {
      "id": "06d200260f37",
      "sceneId": "chem-hcl-fountain",
      "title": "氯化氢的溶解与溶液酸性",
      "subject": "chemistry",
      "subjectZh": "化学",
      "stage": "junior",
      "stageZh": "初中",
      "topic": "空气与气体",
      "path": "./experiments/chemistry/chem-hcl-fountain/index.js",
      "manifestPath": "./experiments/chemistry/chem-hcl-fountain/manifest.json",
      "defaults": {
        "sealed": 1,
        "trigger": 1
      },
      "fields": [
        {
          "key": "sealed",
          "label": "密封",
          "min": 0,
          "max": 1,
          "step": 1,
          "unit": "",
          "options": [
            {
              "label": "无 / 否",
              "value": 0
            },
            {
              "label": "有 / 是",
              "value": 1
            }
          ]
        },
        {
          "key": "trigger",
          "label": "起始注水",
          "min": 0,
          "max": 1,
          "step": 1,
          "unit": "",
          "options": [
            {
              "label": "无 / 否",
              "value": 0
            },
            {
              "label": "有 / 是",
              "value": 1
            }
          ]
        }
      ],
      "sharedApparatus": [
        "GlassVessel",
        "GasJar",
        "DropperPipette",
        "GlassTube",
        "RubberStopper",
        "ReagentBottle",
        "ChemStand",
        "TestTubeClamp",
        "LiquidFill",
        "ParticleCloud",
        "LabBench",
        "ChemLabBench",
        "BottleLabel",
        "LabelBadge",
        "ActionButton",
        "LineArrow2D",
        "MetalBlock",
        "CylinderRod",
        "Polyline3D"
      ]
    },
    {
      "id": "f2fb821f26ed",
      "sceneId": "chem-zinc-fountain",
      "title": "锌与稀硫酸反应形成压差喷泉",
      "subject": "chemistry",
      "subjectZh": "化学",
      "stage": "junior",
      "stageZh": "初中",
      "topic": "金属与氧化还原",
      "path": "./experiments/chemistry/chem-zinc-fountain/index.js",
      "manifestPath": "./experiments/chemistry/chem-zinc-fountain/manifest.json",
      "defaults": {
        "zinc": 1,
        "acid": 1,
        "sealed": 1
      },
      "fields": [
        {
          "key": "zinc",
          "label": "锌粒",
          "min": 0,
          "max": 1,
          "step": 1,
          "unit": "",
          "options": [
            {
              "label": "无 / 否",
              "value": 0
            },
            {
              "label": "有 / 是",
              "value": 1
            }
          ]
        },
        {
          "key": "acid",
          "label": "稀硫酸",
          "min": 0,
          "max": 1,
          "step": 1,
          "unit": "",
          "options": [
            {
              "label": "无 / 否",
              "value": 0
            },
            {
              "label": "有 / 是",
              "value": 1
            }
          ]
        },
        {
          "key": "sealed",
          "label": "反应瓶密封",
          "min": 0,
          "max": 1,
          "step": 1,
          "unit": "",
          "options": [
            {
              "label": "无 / 否",
              "value": 0
            },
            {
              "label": "有 / 是",
              "value": 1
            }
          ]
        }
      ],
      "sharedApparatus": [
        "GlassVessel",
        "GlassTube",
        "RubberStopper",
        "ReagentBottle",
        "ChemStand",
        "TestTubeClamp",
        "LiquidFill",
        "SolidReagentSample",
        "ParticleCloud",
        "LabBench",
        "ChemLabBench",
        "BottleLabel",
        "LabelBadge",
        "ActionButton",
        "LineArrow2D",
        "MetalBlock",
        "CylinderRod",
        "Polyline3D"
      ]
    },
    {
      "id": "d505810298be",
      "sceneId": "chem-naoh-aging",
      "title": "氢氧化钠变质的探究",
      "subject": "chemistry",
      "subjectZh": "化学",
      "stage": "junior",
      "stageZh": "初中",
      "topic": "酸碱盐与离子检验",
      "path": "./experiments/chemistry/chem-naoh-aging/index.js",
      "manifestPath": "./experiments/chemistry/chem-naoh-aging/manifest.json",
      "defaults": {
        "aging": 1,
        "test": 2
      },
      "fields": [
        {
          "key": "aging",
          "label": "已知对照样品",
          "min": 0,
          "max": 2,
          "step": 1,
          "unit": "",
          "options": [
            {
              "label": "未变质",
              "value": 0
            },
            {
              "label": "部分变质",
              "value": 1
            },
            {
              "label": "全部变质",
              "value": 2
            }
          ]
        },
        {
          "key": "test",
          "label": "检验支路",
          "min": 0,
          "max": 2,
          "step": 1,
          "unit": "",
          "options": [
            {
              "label": "加足量稀盐酸",
              "value": 0
            },
            {
              "label": "加过量中性BaCl₂",
              "value": 1
            },
            {
              "label": "除碳酸根后检验上清液",
              "value": 2
            }
          ]
        }
      ],
      "sharedApparatus": [
        "GlassVessel",
        "DropperPipette",
        "ReagentBottle",
        "LiquidFill",
        "SolidHeap",
        "ParticleCloud",
        "LabBench",
        "ChemLabBench",
        "PorcelainBase",
        "BottleLabel",
        "LabelBadge",
        "ActionButton",
        "MetalBlock",
        "CylinderRod"
      ]
    },
    {
      "id": "49d2a6ab7831",
      "sceneId": "chem-sulfate-test",
      "title": "检验粗盐溶液中的硫酸根离子",
      "subject": "chemistry",
      "subjectZh": "化学",
      "stage": "junior",
      "stageZh": "初中",
      "topic": "酸碱盐与离子检验",
      "path": "./experiments/chemistry/chem-sulfate-test/index.js",
      "manifestPath": "./experiments/chemistry/chem-sulfate-test/manifest.json",
      "defaults": {
        "sample": 0,
        "acid": 1,
        "barium": 1
      },
      "fields": [
        {
          "key": "sample",
          "label": "已知对照样品",
          "min": 0,
          "max": 2,
          "step": 1,
          "unit": "",
          "options": [
            {
              "label": "NaCl + Na₂SO₄",
              "value": 0
            },
            {
              "label": "NaCl + Na₂CO₃",
              "value": 1
            },
            {
              "label": "纯NaCl",
              "value": 2
            }
          ]
        },
        {
          "key": "acid",
          "label": "先用稀HCl酸化",
          "min": 0,
          "max": 1,
          "step": 1,
          "unit": "",
          "options": [
            {
              "label": "无 / 否",
              "value": 0
            },
            {
              "label": "有 / 是",
              "value": 1
            }
          ]
        },
        {
          "key": "barium",
          "label": "再加BaCl₂",
          "min": 0,
          "max": 1,
          "step": 1,
          "unit": "",
          "options": [
            {
              "label": "无 / 否",
              "value": 0
            },
            {
              "label": "有 / 是",
              "value": 1
            }
          ]
        }
      ],
      "sharedApparatus": [
        "GlassVessel",
        "DropperPipette",
        "ReagentBottle",
        "LiquidFill",
        "SolidHeap",
        "ParticleCloud",
        "LabBench",
        "ChemLabBench",
        "PorcelainBase",
        "BottleLabel",
        "LabelBadge",
        "ActionButton",
        "MetalBlock",
        "CylinderRod"
      ]
    },
    {
      "id": "f49599cc2a0f",
      "sceneId": "chem-ammonia-preparation",
      "title": "制备氨气并检验其性质",
      "subject": "chemistry",
      "subjectZh": "化学",
      "stage": "junior",
      "stageZh": "初中",
      "topic": "空气与气体",
      "path": "./experiments/chemistry/chem-ammonia-preparation/index.js",
      "manifestPath": "./experiments/chemistry/chem-ammonia-preparation/manifest.json",
      "defaults": {
        "reagents": 1,
        "heat": 1,
        "dryer": 1,
        "wet": 1
      },
      "fields": [
        {
          "key": "reagents",
          "label": "NH₄Cl / Ca(OH)₂原料",
          "min": 0,
          "max": 1,
          "step": 1,
          "unit": "",
          "options": [
            {
              "label": "无 / 否",
              "value": 0
            },
            {
              "label": "有 / 是",
              "value": 1
            }
          ]
        },
        {
          "key": "heat",
          "label": "加热",
          "min": 0,
          "max": 1,
          "step": 1,
          "unit": "",
          "options": [
            {
              "label": "无 / 否",
              "value": 0
            },
            {
              "label": "有 / 是",
              "value": 1
            }
          ]
        },
        {
          "key": "dryer",
          "label": "CaO干燥管",
          "min": 0,
          "max": 1,
          "step": 1,
          "unit": "",
          "options": [
            {
              "label": "无 / 否",
              "value": 0
            },
            {
              "label": "有 / 是",
              "value": 1
            }
          ]
        },
        {
          "key": "wet",
          "label": "湿润红石蕊",
          "min": 0,
          "max": 1,
          "step": 1,
          "unit": "",
          "options": [
            {
              "label": "无 / 否",
              "value": 0
            },
            {
              "label": "有 / 是",
              "value": 1
            }
          ]
        }
      ],
      "sharedApparatus": [
        "AlcoholLamp",
        "Flame",
        "GlassVessel",
        "GlassTube",
        "RubberStopper",
        "ChemStand",
        "TestTubeClamp",
        "LiquidFill",
        "SolidHeap",
        "SolidReagentSample",
        "LabBench",
        "ChemLabBench",
        "LabelBadge",
        "ActionButton",
        "MetalBlock",
        "CylinderRod"
      ]
    },
    {
      "id": "6ee8b89dd90f",
      "sceneId": "chem-alcohol-flame",
      "title": "酒精灯的火焰",
      "subject": "chemistry",
      "subjectZh": "化学",
      "stage": "junior",
      "stageZh": "初中",
      "topic": "实验操作与物态变化",
      "path": "./experiments/chemistry/chem-alcohol-flame/index.js",
      "manifestPath": "./experiments/chemistry/chem-alcohol-flame/manifest.json",
      "defaults": {
        "lit": 1,
        "zone": 2
      },
      "fields": [
        {
          "key": "lit",
          "label": "点燃",
          "min": 0,
          "max": 1,
          "step": 1,
          "unit": "",
          "options": [
            {
              "label": "无 / 否",
              "value": 0
            },
            {
              "label": "有 / 是",
              "value": 1
            }
          ]
        },
        {
          "key": "zone",
          "label": "木条接触区域",
          "min": 0,
          "max": 2,
          "step": 1,
          "unit": "",
          "options": [
            {
              "label": "焰心",
              "value": 0
            },
            {
              "label": "内焰",
              "value": 1
            },
            {
              "label": "外焰",
              "value": 2
            }
          ]
        }
      ],
      "sharedApparatus": [
        "AlcoholLamp",
        "Flame",
        "ChemStand",
        "TestTubeClamp",
        "LiquidFill",
        "LabBench",
        "ChemLabBench",
        "LabelBadge",
        "ActionButton",
        "MetalBlock",
        "CylinderRod"
      ]
    },
    {
      "id": "e3008c3e9975",
      "sceneId": "chem-sulfuric-dilution",
      "title": "浓硫酸的稀释",
      "subject": "chemistry",
      "subjectZh": "化学",
      "stage": "junior",
      "stageZh": "初中",
      "topic": "酸碱盐与离子检验",
      "path": "./experiments/chemistry/chem-sulfuric-dilution/index.js",
      "manifestPath": "./experiments/chemistry/chem-sulfuric-dilution/manifest.json",
      "defaults": {
        "order": 0,
        "slow": 1,
        "stir": 1
      },
      "fields": [
        {
          "key": "order",
          "label": "加入顺序",
          "min": 0,
          "max": 1,
          "step": 1,
          "unit": "",
          "options": [
            {
              "label": "酸加入水",
              "value": 0
            },
            {
              "label": "水加入酸",
              "value": 1
            }
          ]
        },
        {
          "key": "slow",
          "label": "缓慢加入",
          "min": 0,
          "max": 1,
          "step": 1,
          "unit": "",
          "options": [
            {
              "label": "无 / 否",
              "value": 0
            },
            {
              "label": "有 / 是",
              "value": 1
            }
          ]
        },
        {
          "key": "stir",
          "label": "玻璃棒搅拌",
          "min": 0,
          "max": 1,
          "step": 1,
          "unit": "",
          "options": [
            {
              "label": "无 / 否",
              "value": 0
            },
            {
              "label": "有 / 是",
              "value": 1
            }
          ]
        }
      ],
      "sharedApparatus": [
        "GlassVessel",
        "ReactionBeaker",
        "GlassTube",
        "ReagentBottle",
        "ChemStand",
        "TestTubeClamp",
        "LiquidFill",
        "ParticleCloud",
        "LabBench",
        "ChemLabBench",
        "BottleLabel",
        "LabelBadge",
        "ActionButton",
        "MetalBlock",
        "CylinderRod"
      ]
    },
    {
      "id": "a512995dc19f",
      "sceneId": "chem-charcoal-burning",
      "title": "木炭分别在空气和氧气中燃烧",
      "subject": "chemistry",
      "subjectZh": "化学",
      "stage": "junior",
      "stageZh": "初中",
      "topic": "燃烧与化学反应",
      "path": "./experiments/chemistry/chem-charcoal-burning/index.js",
      "manifestPath": "./experiments/chemistry/chem-charcoal-burning/manifest.json",
      "defaults": {
        "gas": 1,
        "ignite": 1
      },
      "fields": [
        {
          "key": "gas",
          "label": "瓶内气氛",
          "min": 0,
          "max": 1,
          "step": 1,
          "unit": "",
          "options": [
            {
              "label": "空气",
              "value": 0
            },
            {
              "label": "氧气",
              "value": 1
            }
          ]
        },
        {
          "key": "ignite",
          "label": "已引燃木炭",
          "min": 0,
          "max": 1,
          "step": 1,
          "unit": "",
          "options": [
            {
              "label": "无 / 否",
              "value": 0
            },
            {
              "label": "有 / 是",
              "value": 1
            }
          ]
        }
      ],
      "sharedApparatus": [
        "GlassVessel",
        "ReagentBottle",
        "ChemStand",
        "TestTubeClamp",
        "LiquidFill",
        "SolidReagentSample",
        "LabBench",
        "ChemLabBench",
        "BottleLabel",
        "LabelBadge",
        "ActionButton",
        "MetalBlock",
        "CylinderRod"
      ]
    },
    {
      "id": "1e3e5423ae1c",
      "sceneId": "chem-gold-foil",
      "title": "α 粒子散射与原子核",
      "subject": "chemistry",
      "subjectZh": "化学",
      "stage": "junior",
      "stageZh": "初中",
      "topic": "物质组成与微观结构",
      "path": "./experiments/chemistry/chem-gold-foil/index.js",
      "manifestPath": "./experiments/chemistry/chem-gold-foil/manifest.json",
      "defaults": {
        "energy": 5,
        "impact": 100,
        "model": 0
      },
      "fields": [
        {
          "key": "energy",
          "label": "α粒子入射能量",
          "min": 2,
          "max": 8,
          "step": 1,
          "unit": "MeV"
        },
        {
          "key": "impact",
          "label": "瞄准距离 b",
          "min": 10,
          "max": 300,
          "step": 10,
          "unit": "fm"
        },
        {
          "key": "model",
          "label": "散射中心",
          "min": 0,
          "max": 1,
          "step": 1,
          "unit": "",
          "options": [
            {
              "label": "Au核 Z=79",
              "value": 0
            },
            {
              "label": "弱散射 Z=1对照",
              "value": 1
            }
          ]
        }
      ],
      "sharedApparatus": [
        "LabBench",
        "ChemLabBench",
        "LabelBadge",
        "ActionButton",
        "MetalBlock",
        "CylinderRod",
        "Polyline3D"
      ]
    },
    {
      "id": "0758f541bffc",
      "sceneId": "chem-airtightness",
      "title": "检查装置气密性",
      "subject": "chemistry",
      "subjectZh": "化学",
      "stage": "junior",
      "stageZh": "初中",
      "topic": "实验操作与物态变化",
      "path": "./experiments/chemistry/chem-airtightness/index.js",
      "manifestPath": "./experiments/chemistry/chem-airtightness/manifest.json",
      "defaults": {
        "sealed": 1,
        "warm": 1
      },
      "fields": [
        {
          "key": "sealed",
          "label": "塞口密封",
          "min": 0,
          "max": 1,
          "step": 1,
          "unit": "",
          "options": [
            {
              "label": "无 / 否",
              "value": 0
            },
            {
              "label": "有 / 是",
              "value": 1
            }
          ]
        },
        {
          "key": "warm",
          "label": "温热后冷却",
          "min": 0,
          "max": 1,
          "step": 1,
          "unit": "",
          "options": [
            {
              "label": "无 / 否",
              "value": 0
            },
            {
              "label": "有 / 是",
              "value": 1
            }
          ]
        }
      ],
      "sharedApparatus": [
        "GlassVessel",
        "ConicalFlask",
        "ReactionBeaker",
        "GlassTube",
        "RubberStopper",
        "ChemStand",
        "TestTubeClamp",
        "LiquidFill",
        "ParticleCloud",
        "LabBench",
        "ChemLabBench",
        "LabelBadge",
        "ActionButton",
        "MetalBlock",
        "CylinderRod"
      ]
    },
    {
      "id": "ab50ac931c4e",
      "sceneId": "chem-co2-funnel",
      "title": "长颈漏斗制取二氧化碳的液封条件",
      "subject": "chemistry",
      "subjectZh": "化学",
      "stage": "junior",
      "stageZh": "初中",
      "topic": "空气与气体",
      "path": "./experiments/chemistry/chem-co2-funnel/index.js",
      "manifestPath": "./experiments/chemistry/chem-co2-funnel/manifest.json",
      "defaults": {
        "depth": 1,
        "sealed": 1,
        "acid": 1
      },
      "fields": [
        {
          "key": "depth",
          "label": "漏斗下端位置",
          "min": 0,
          "max": 1,
          "step": 1,
          "unit": "",
          "options": [
            {
              "label": "露出液面",
              "value": 0
            },
            {
              "label": "浸入液面",
              "value": 1
            }
          ]
        },
        {
          "key": "sealed",
          "label": "塞口密封",
          "min": 0,
          "max": 1,
          "step": 1,
          "unit": "",
          "options": [
            {
              "label": "无 / 否",
              "value": 0
            },
            {
              "label": "有 / 是",
              "value": 1
            }
          ]
        },
        {
          "key": "acid",
          "label": "稀盐酸",
          "min": 0,
          "max": 1,
          "step": 1,
          "unit": "",
          "options": [
            {
              "label": "无 / 否",
              "value": 0
            },
            {
              "label": "有 / 是",
              "value": 1
            }
          ]
        }
      ],
      "sharedApparatus": [
        "GlassVessel",
        "ConicalFlask",
        "GlassTube",
        "RubberStopper",
        "ChemStand",
        "TestTubeClamp",
        "SolidHeap",
        "ParticleCloud",
        "LabBench",
        "ChemLabBench",
        "LabelBadge",
        "ActionButton",
        "LineArrow2D",
        "MetalBlock",
        "CylinderRod",
        "Polyline3D"
      ]
    },
    {
      "id": "9b2caa7c9178",
      "sceneId": "chem-hydrogen-water",
      "title": "制取氢气并用排水法收集",
      "subject": "chemistry",
      "subjectZh": "化学",
      "stage": "junior",
      "stageZh": "初中",
      "topic": "空气与气体",
      "path": "./experiments/chemistry/chem-hydrogen-water/index.js",
      "manifestPath": "./experiments/chemistry/chem-hydrogen-water/manifest.json",
      "defaults": {
        "zinc": 0.195,
        "acid": 4,
        "purge": 1
      },
      "fields": [
        {
          "key": "zinc",
          "label": "锌初始质量",
          "min": 0.065,
          "max": 0.39,
          "step": 0.065,
          "unit": "g"
        },
        {
          "key": "acid",
          "label": "H₂SO₄初始量",
          "min": 1,
          "max": 8,
          "step": 1,
          "unit": "mmol"
        },
        {
          "key": "purge",
          "label": "已排尽初始空气",
          "min": 0,
          "max": 1,
          "step": 1,
          "unit": "",
          "options": [
            {
              "label": "无 / 否",
              "value": 0
            },
            {
              "label": "有 / 是",
              "value": 1
            }
          ]
        }
      ],
      "sharedApparatus": [
        "GlassVessel",
        "ConicalFlask",
        "GraduatedCylinder",
        "GlassTube",
        "RubberStopper",
        "ReagentBottle",
        "ChemStand",
        "TestTubeClamp",
        "LiquidFill",
        "SolidReagentSample",
        "ParticleCloud",
        "LabBench",
        "ChemLabBench",
        "BottleLabel",
        "LabelBadge",
        "ActionButton",
        "MetalBlock",
        "CylinderRod",
        "DrainageGasCollector"
      ]
    },
    {
      "id": "be82c5e82811",
      "sceneId": "chem-chlorate-oxygen",
      "title": "加热氯酸钾制取氧气",
      "subject": "chemistry",
      "subjectZh": "化学",
      "stage": "junior",
      "stageZh": "初中",
      "topic": "空气与气体",
      "path": "./experiments/chemistry/chem-chlorate-oxygen/index.js",
      "manifestPath": "./experiments/chemistry/chem-chlorate-oxygen/manifest.json",
      "defaults": {
        "mass": 0.3,
        "catalyst": 1,
        "heat": 1
      },
      "fields": [
        {
          "key": "mass",
          "label": "KClO₃初始质量",
          "min": 0.1,
          "max": 0.6,
          "step": 0.1,
          "unit": "g"
        },
        {
          "key": "catalyst",
          "label": "MnO₂催化剂",
          "min": 0,
          "max": 1,
          "step": 1,
          "unit": "",
          "options": [
            {
              "label": "无 / 否",
              "value": 0
            },
            {
              "label": "有 / 是",
              "value": 1
            }
          ]
        },
        {
          "key": "heat",
          "label": "充分加热",
          "min": 0,
          "max": 1,
          "step": 1,
          "unit": "",
          "options": [
            {
              "label": "无 / 否",
              "value": 0
            },
            {
              "label": "有 / 是",
              "value": 1
            }
          ]
        }
      ],
      "sharedApparatus": [
        "AlcoholLamp",
        "Flame",
        "GlassVessel",
        "GraduatedSyringe",
        "GlassTube",
        "RubberStopper",
        "ReagentBottle",
        "ChemStand",
        "TestTubeClamp",
        "LiquidFill",
        "SolidHeap",
        "LabBench",
        "ChemLabBench",
        "BottleLabel",
        "LabelBadge",
        "ActionButton",
        "MetalBlock",
        "CylinderRod"
      ]
    },
    {
      "id": "95ababd99ebd",
      "sceneId": "chem-candle-observation",
      "title": "观察与描述蜡烛及其燃烧",
      "subject": "chemistry",
      "subjectZh": "化学",
      "stage": "junior",
      "stageZh": "初中",
      "topic": "燃烧与化学反应",
      "path": "./experiments/chemistry/chem-candle-observation/index.js",
      "manifestPath": "./experiments/chemistry/chem-candle-observation/manifest.json",
      "defaults": {
        "lit": 1,
        "test": 0
      },
      "fields": [
        {
          "key": "lit",
          "label": "点燃蜡烛",
          "min": 0,
          "max": 1,
          "step": 1,
          "unit": "",
          "options": [
            {
              "label": "无 / 否",
              "value": 0
            },
            {
              "label": "有 / 是",
              "value": 1
            }
          ]
        },
        {
          "key": "test",
          "label": "观察方法",
          "min": 0,
          "max": 2,
          "step": 1,
          "unit": "",
          "options": [
            {
              "label": "冷玻璃片置于焰上",
              "value": 0
            },
            {
              "label": "玻璃片伸入内焰",
              "value": 1
            },
            {
              "label": "观察熄灭后白烟",
              "value": 2
            }
          ]
        }
      ],
      "sharedApparatus": [
        "Flame",
        "ChemStand",
        "TestTubeClamp",
        "GasDiffusionCloud",
        "LabBench",
        "ChemLabBench",
        "LabelBadge",
        "ActionButton",
        "MetalBlock",
        "CylinderRod"
      ]
    },
    {
      "id": "9ff4d5e65666",
      "sceneId": "chem-acid-base-salt",
      "title": "比较酸、碱、盐的离子组成",
      "subject": "chemistry",
      "subjectZh": "化学",
      "stage": "junior",
      "stageZh": "初中",
      "topic": "酸碱盐与离子检验",
      "path": "./experiments/chemistry/chem-acid-base-salt/index.js",
      "manifestPath": "./experiments/chemistry/chem-acid-base-salt/manifest.json",
      "defaults": {
        "solute": 0,
        "view": 0
      },
      "fields": [
        {
          "key": "solute",
          "label": "所选物质",
          "min": 0,
          "max": 4,
          "step": 1,
          "unit": "",
          "options": [
            {
              "label": "HCl",
              "value": 0
            },
            {
              "label": "NaOH",
              "value": 1
            },
            {
              "label": "NaCl",
              "value": 2
            },
            {
              "label": "Na₂SO₄",
              "value": 3
            },
            {
              "label": "Na₂CO₃",
              "value": 4
            }
          ]
        },
        {
          "key": "view",
          "label": "显示层次",
          "min": 0,
          "max": 1,
          "step": 1,
          "unit": "",
          "options": [
            {
              "label": "溶液离子示意",
              "value": 0
            },
            {
              "label": "化学式单位组成",
              "value": 1
            }
          ]
        }
      ],
      "sharedApparatus": [
        "GlassVessel",
        "ReactionBeaker",
        "ReagentBottle",
        "LiquidFill",
        "LabBench",
        "ChemLabBench",
        "BottleLabel",
        "LabelBadge",
        "ActionButton",
        "MetalBlock",
        "CylinderRod"
      ]
    },
    {
      "id": "af3d012b5052",
      "sceneId": "chem-metal-activity",
      "title": "金属的活动性顺序",
      "subject": "chemistry",
      "subjectZh": "化学",
      "stage": "junior",
      "stageZh": "初中",
      "topic": "金属与氧化还原",
      "path": "./experiments/chemistry/chem-metal-activity/index.js",
      "manifestPath": "./experiments/chemistry/chem-metal-activity/manifest.json",
      "defaults": {
        "metal": 2,
        "salt": 3,
        "mass": 0.1,
        "saltMmol": 2
      },
      "fields": [
        {
          "key": "metal",
          "label": "金属片",
          "min": 0,
          "max": 3,
          "step": 1,
          "unit": "",
          "options": [
            {
              "label": "Mg",
              "value": 0
            },
            {
              "label": "Zn",
              "value": 1
            },
            {
              "label": "Fe",
              "value": 2
            },
            {
              "label": "Cu",
              "value": 3
            }
          ]
        },
        {
          "key": "salt",
          "label": "盐溶液金属离子",
          "min": 0,
          "max": 3,
          "step": 1,
          "unit": "",
          "options": [
            {
              "label": "Mg²⁺",
              "value": 0
            },
            {
              "label": "Zn²⁺",
              "value": 1
            },
            {
              "label": "Fe²⁺",
              "value": 2
            },
            {
              "label": "Cu²⁺",
              "value": 3
            }
          ]
        },
        {
          "key": "mass",
          "label": "金属片初始质量",
          "min": 0.05,
          "max": 0.2,
          "step": 0.05,
          "unit": "g"
        },
        {
          "key": "saltMmol",
          "label": "原金属离子量",
          "min": 0.5,
          "max": 3,
          "step": 0.5,
          "unit": "mmol"
        }
      ],
      "sharedApparatus": [
        "GlassVessel",
        "ReactionBeaker",
        "ReagentBottle",
        "ChemStand",
        "TestTubeClamp",
        "LiquidFill",
        "LabBench",
        "ChemLabBench",
        "BottleLabel",
        "LabelBadge",
        "ActionButton",
        "MetalBlock",
        "CylinderRod"
      ]
    },
    {
      "id": "bd2ef80fe9ce",
      "sceneId": "chem-sulfur-burning",
      "title": "硫分别在空气和氧气中燃烧",
      "subject": "chemistry",
      "subjectZh": "化学",
      "stage": "junior",
      "stageZh": "初中",
      "topic": "空气与气体",
      "path": "./experiments/chemistry/chem-sulfur-burning/index.js",
      "manifestPath": "./experiments/chemistry/chem-sulfur-burning/manifest.json",
      "defaults": {
        "gas": 1,
        "ignite": 1
      },
      "fields": [
        {
          "key": "gas",
          "label": "瓶内气氛",
          "min": 0,
          "max": 1,
          "step": 1,
          "unit": "",
          "options": [
            {
              "label": "空气",
              "value": 0
            },
            {
              "label": "氧气",
              "value": 1
            }
          ]
        },
        {
          "key": "ignite",
          "label": "已引燃硫",
          "min": 0,
          "max": 1,
          "step": 1,
          "unit": "",
          "options": [
            {
              "label": "无 / 否",
              "value": 0
            },
            {
              "label": "有 / 是",
              "value": 1
            }
          ]
        }
      ],
      "sharedApparatus": [
        "GlassVessel",
        "ReagentBottle",
        "ChemStand",
        "TestTubeClamp",
        "LiquidFill",
        "SolidReagentSample",
        "LabBench",
        "ChemLabBench",
        "BottleLabel",
        "LabelBadge",
        "ActionButton",
        "MetalBlock",
        "CylinderRod"
      ]
    }
  ],
  "apparatus": [
    {
      "id": "voltmeter",
      "exportName": "Voltmeter",
      "zhName": "直流电压表",
      "category": "electricity",
      "categoryZh": "电学与磁学",
      "discipline": "physics",
      "sourceSymbol": "Hu",
      "author": "extracted",
      "description": "独立封装的直流电压表组件（含 0~3V / 0~15V 动态刻度表盘、偏转指针与红黑接线柱）",
      "defaults": {
        "value": 1.8,
        "max": 3,
        "title": "直流电压表",
        "size": 1.1,
        "terminals": true
      },
      "propsSchema": [
        {
          "key": "value",
          "type": "number",
          "default": 1.8,
          "desc": "表盘读数 (V)"
        },
        {
          "key": "max",
          "type": "number",
          "default": 3,
          "desc": "量程上限，常见 3 或 15 (V)"
        },
        {
          "key": "title",
          "type": "string",
          "default": "直流电压表",
          "desc": "表盘标题"
        },
        {
          "key": "size",
          "type": "number",
          "default": 1.1,
          "desc": "表头宽度尺寸"
        },
        {
          "key": "terminals",
          "type": "boolean",
          "default": true,
          "desc": "是否显示红黑接线柱"
        },
        {
          "key": "at",
          "type": "vec3",
          "default": [
            0,
            0,
            0
          ],
          "desc": "世界坐标位置"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        1.9,
        2.2,
        3.9
      ],
      "target": [
        0,
        1.15,
        0
      ],
      "usedInCount": 1,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "ammeter",
      "exportName": "Ammeter",
      "zhName": "直流电流表",
      "category": "electricity",
      "categoryZh": "电学与磁学",
      "discipline": "physics",
      "sourceSymbol": "Hu",
      "author": "extracted",
      "description": "独立封装的直流电流表组件（含 0~0.6A / 0~3A 动态刻度表盘、偏转指针与红黑接线柱）",
      "defaults": {
        "value": 0.36,
        "max": 0.6,
        "title": "直流电流表",
        "size": 1.1,
        "terminals": true
      },
      "propsSchema": [
        {
          "key": "value",
          "type": "number",
          "default": 0.36,
          "desc": "表盘电流读数 (A)"
        },
        {
          "key": "max",
          "type": "number",
          "default": 0.6,
          "desc": "量程上限，常见 0.6 或 3 (A)"
        },
        {
          "key": "title",
          "type": "string",
          "default": "直流电流表",
          "desc": "表盘标题"
        },
        {
          "key": "size",
          "type": "number",
          "default": 1.1,
          "desc": "表头宽度尺寸"
        },
        {
          "key": "terminals",
          "type": "boolean",
          "default": true,
          "desc": "是否显示红黑接线柱"
        },
        {
          "key": "at",
          "type": "vec3",
          "default": [
            0,
            0,
            0
          ],
          "desc": "世界坐标位置"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        1.9,
        2.2,
        3.9
      ],
      "target": [
        0,
        1.15,
        0
      ],
      "usedInCount": 2,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "dc-meter",
      "exportName": "DCMeter",
      "zhName": "通用直流电流/电压表",
      "category": "electricity",
      "categoryZh": "电学与磁学",
      "discipline": "physics",
      "sourceSymbol": "Hu",
      "author": "extracted",
      "description": "通用直流电表原语（Hu），支持切换 A / V 单位与任意满量程",
      "defaults": {
        "value": 0.45,
        "max": 1,
        "unit": "A",
        "title": "直流电表",
        "size": 1.1,
        "terminals": true
      },
      "propsSchema": [
        {
          "key": "value",
          "type": "number",
          "default": 0.45,
          "desc": "表盘示数"
        },
        {
          "key": "max",
          "type": "number",
          "default": 1,
          "desc": "满量程"
        },
        {
          "key": "unit",
          "type": "string",
          "default": "A",
          "desc": "单位 'A' 或 'V'"
        },
        {
          "key": "title",
          "type": "string",
          "default": "直流电表",
          "desc": "表盘名称"
        },
        {
          "key": "size",
          "type": "number",
          "default": 1.1,
          "desc": "尺寸缩放"
        },
        {
          "key": "terminals",
          "type": "boolean",
          "default": true,
          "desc": "显示接线柱"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        1.9,
        2.2,
        3.9
      ],
      "target": [
        0,
        1.15,
        0
      ],
      "usedInCount": 3,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "compact-voltmeter",
      "exportName": "CompactVoltmeter",
      "zhName": "高中紧凑型电压表",
      "category": "electricity",
      "categoryZh": "电学与磁学",
      "discipline": "physics",
      "sourceSymbol": "mc",
      "author": "extracted",
      "description": "高中电学实验专用的斜面数显紧凑电压表模块",
      "defaults": {
        "name": "VOLTMETER · V",
        "value": "2.45 V",
        "polarity": true
      },
      "propsSchema": [
        {
          "key": "name",
          "type": "string",
          "default": "VOLTMETER · V",
          "desc": "表头标题"
        },
        {
          "key": "value",
          "type": "string",
          "default": "2.45 V",
          "desc": "数显文本"
        },
        {
          "key": "polarity",
          "type": "boolean",
          "default": true,
          "desc": "是否显示极性符号"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        2.1,
        2.2,
        3.8
      ],
      "target": [
        0,
        1.05,
        0
      ],
      "usedInCount": 2,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "compact-ammeter",
      "exportName": "CompactAmmeter",
      "zhName": "高中紧凑型电流表",
      "category": "electricity",
      "categoryZh": "电学与磁学",
      "discipline": "physics",
      "sourceSymbol": "mc",
      "author": "extracted",
      "description": "高中电学实验专用的斜面数显紧凑电流表模块",
      "defaults": {
        "name": "AMMETER · A",
        "value": "0.42 A",
        "polarity": true
      },
      "propsSchema": [
        {
          "key": "name",
          "type": "string",
          "default": "AMMETER · A",
          "desc": "表头标题"
        },
        {
          "key": "value",
          "type": "string",
          "default": "0.42 A",
          "desc": "数显文本"
        },
        {
          "key": "polarity",
          "type": "boolean",
          "default": true,
          "desc": "是否显示极性符号"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        2.1,
        2.2,
        3.8
      ],
      "target": [
        0,
        1.05,
        0
      ],
      "usedInCount": 2,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "pedestal-meter",
      "exportName": "PedestalMeter",
      "zhName": "立柱台座直流表",
      "category": "electricity",
      "categoryZh": "电学与磁学",
      "discipline": "physics",
      "sourceSymbol": "Of",
      "author": "extracted",
      "description": "自带底座、立柱支架与底座接线柱的台式直流电表（源自电功率实验）",
      "defaults": {
        "value": 2.5,
        "max": 3,
        "unit": "V",
        "title": "直流电压表"
      },
      "propsSchema": [
        {
          "key": "value",
          "type": "number",
          "default": 2.5,
          "desc": "测量读数"
        },
        {
          "key": "max",
          "type": "number",
          "default": 3,
          "desc": "量程上限"
        },
        {
          "key": "unit",
          "type": "string",
          "default": "V",
          "desc": "单位 'A' / 'V'"
        },
        {
          "key": "title",
          "type": "string",
          "default": "直流电压表",
          "desc": "标签标题"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        2.2,
        2.5,
        4.2
      ],
      "target": [
        0,
        1.35,
        0
      ],
      "usedInCount": 1,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "power-supply",
      "exportName": "PowerSupply",
      "zhName": "可调直流学生电源",
      "category": "electricity",
      "categoryZh": "电学与磁学",
      "discipline": "physics",
      "sourceSymbol": "Hh",
      "author": "extracted",
      "description": "带数显窗口与红黑可接端子柱的学生用直流电源 / 恒流电源",
      "defaults": {
        "voltage": 6,
        "currentMode": false
      },
      "propsSchema": [
        {
          "key": "voltage",
          "type": "number",
          "default": 6,
          "desc": "输出电压(V)或电流(A)"
        },
        {
          "key": "currentMode",
          "type": "boolean",
          "default": false,
          "desc": "是否为恒流电源模式"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        2.2,
        2.2,
        3.8
      ],
      "target": [
        0,
        1.05,
        0
      ],
      "usedInCount": 3,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "dc-source-box",
      "exportName": "DCSourceBox",
      "zhName": "高中直流电池盒电源",
      "category": "electricity",
      "categoryZh": "电学与磁学",
      "discipline": "physics",
      "sourceSymbol": "vp",
      "author": "extracted",
      "description": "高中电学实验专用的密封电池盒直流电源模块",
      "defaults": {
        "title": "DC CELL",
        "value": "3.0 V"
      },
      "propsSchema": [
        {
          "key": "title",
          "type": "string",
          "default": "DC CELL",
          "desc": "电源盒铭牌"
        },
        {
          "key": "value",
          "type": "string",
          "default": "3.0 V",
          "desc": "标称电动势/电压"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        2.1,
        2.2,
        3.8
      ],
      "target": [
        0,
        1,
        0
      ],
      "usedInCount": 2,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "knife-switch",
      "exportName": "KnifeSwitch",
      "zhName": "单刀开关",
      "category": "electricity",
      "categoryZh": "电学与磁学",
      "discipline": "physics",
      "sourceSymbol": "Wh",
      "author": "extracted",
      "description": "金属刀片 + 绝缘手柄的单刀单掷电路开关（支持直接点击开合）",
      "defaults": {
        "closed": 0
      },
      "propsSchema": [
        {
          "key": "closed",
          "type": "number",
          "default": 0,
          "desc": "开合状态：1 闭合 / 0 断开"
        },
        {
          "key": "onClick",
          "type": "function",
          "default": null,
          "desc": "点击切换回调"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": "closed",
      "camera": [
        1.8,
        2.1,
        3.8
      ],
      "target": [
        0,
        0.95,
        0
      ],
      "usedInCount": 3,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "compact-switch",
      "exportName": "CompactSwitch",
      "zhName": "高中紧凑型单刀开关",
      "category": "electricity",
      "categoryZh": "电学与磁学",
      "discipline": "physics",
      "sourceSymbol": "yp",
      "author": "extracted",
      "description": "用于高中电磁学面板电路的紧凑单刀开关",
      "defaults": {
        "closed": 1
      },
      "propsSchema": [
        {
          "key": "closed",
          "type": "number",
          "default": 1,
          "desc": "是否闭合（1/0）"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        1.8,
        2,
        3.8
      ],
      "target": [
        0,
        0.95,
        0
      ],
      "usedInCount": 2,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "light-bulb",
      "exportName": "LightBulb",
      "zhName": "小灯泡（2.5V 0.3A）",
      "category": "electricity",
      "categoryZh": "电学与磁学",
      "discipline": "physics",
      "sourceSymbol": "Mg",
      "author": "extracted",
      "description": "带螺纹灯座、玻璃泡壳、动态发热灯丝与发光点光源的小灯泡",
      "defaults": {
        "brightness": 0.85
      },
      "propsSchema": [
        {
          "key": "brightness",
          "type": "number",
          "default": 0.85,
          "desc": "亮度因子 0~1.5"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        1.9,
        2.3,
        3.8
      ],
      "target": [
        0,
        1.15,
        0
      ],
      "usedInCount": 2,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "fixed-resistor",
      "exportName": "FixedResistor",
      "zhName": "定值绕线电阻",
      "category": "electricity",
      "categoryZh": "电学与磁学",
      "discipline": "physics",
      "sourceSymbol": "R",
      "author": "extracted",
      "description": "由底座、瓷管骨架、铜丝线圈、双接线柱与欧姆铭牌构成的独立定值电阻器（源自 ammeter 场景）",
      "defaults": {
        "ohms": 10
      },
      "propsSchema": [
        {
          "key": "ohms",
          "type": "number",
          "default": 10,
          "desc": "标称阻值 (Ω)"
        },
        {
          "key": "at",
          "type": "vec3",
          "default": [
            0,
            0,
            0
          ],
          "desc": "世界坐标位置"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        2.2,
        2.2,
        3.9
      ],
      "target": [
        0,
        1,
        0
      ],
      "usedInCount": 1,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "sliding-rheostat",
      "exportName": "SlidingRheostat",
      "zhName": "滑动变阻器",
      "category": "electricity",
      "categoryZh": "电学与磁学",
      "discipline": "physics",
      "sourceSymbol": "wb",
      "author": "extracted",
      "description": "含绝缘瓷筒、金属丝密绕线圈、金属导杆、可滑动滑片与双接线柱的滑动变阻器（已归心）",
      "defaults": {
        "load": 8
      },
      "propsSchema": [
        {
          "key": "load",
          "type": "number",
          "default": 8,
          "desc": "滑片电阻值（约 2~18 Ω，控制滑片位置）"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        2.4,
        2.3,
        4.1
      ],
      "target": [
        0,
        1.1,
        0
      ],
      "usedInCount": 2,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "solenoid-coil",
      "exportName": "SolenoidCoil",
      "zhName": "电磁螺线管线圈",
      "category": "electricity",
      "categoryZh": "电学与磁学",
      "discipline": "physics",
      "sourceSymbol": "Ab",
      "author": "extracted",
      "description": "带绝缘骨架、多匝铜线绕组、底座支架与双接线柱的可调匝数螺线管线圈（已归心）",
      "defaults": {
        "turns": 360
      },
      "propsSchema": [
        {
          "key": "turns",
          "type": "number",
          "default": 360,
          "desc": "绕组匝数（90~450）"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        2.3,
        2.4,
        4.2
      ],
      "target": [
        0,
        1.35,
        0
      ],
      "usedInCount": 2,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "micrometer",
      "exportName": "Micrometer",
      "zhName": "螺旋测微器（千分尺）",
      "category": "electricity",
      "categoryZh": "电学与磁学",
      "discipline": "physics",
      "sourceSymbol": "Cb",
      "author": "extracted",
      "description": "含底座、U 形弓架、测砧、测微螺杆、主尺与可读微分筒刻度的螺旋测微器（已归心）",
      "defaults": {
        "diameter": 0.45
      },
      "propsSchema": [
        {
          "key": "diameter",
          "type": "number",
          "default": 0.45,
          "desc": "被测金属丝直径 (mm)"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        2.1,
        2.2,
        3.8
      ],
      "target": [
        0,
        1,
        0
      ],
      "usedInCount": 1,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "resistance-wire-post",
      "exportName": "ResistanceWirePost",
      "zhName": "电阻丝固定接线立柱",
      "category": "electricity",
      "categoryZh": "电学与磁学",
      "discipline": "physics",
      "sourceSymbol": "s2",
      "author": "extracted",
      "description": "带旋钮压线卡头与正极接线柱的金属丝导轨立柱（已归心）",
      "defaults": {
        "color": "#b79c72"
      },
      "propsSchema": [
        {
          "key": "color",
          "type": "string",
          "default": "#b79c72",
          "desc": "压线块金属色"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        1.8,
        2,
        3.6
      ],
      "target": [
        0,
        0.95,
        0
      ],
      "usedInCount": 1,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "bar-magnet",
      "exportName": "BarMagnet",
      "zhName": "条形磁铁（N / S 极）",
      "category": "electricity",
      "categoryZh": "电学与磁学",
      "discipline": "physics",
      "sourceSymbol": "R",
      "author": "extracted",
      "description": "红蓝分色、带防滚底座与 N/S 极性标识的条形永磁铁（支持点击翻转极性）",
      "defaults": {
        "polarity": 0,
        "showLabels": true
      },
      "propsSchema": [
        {
          "key": "polarity",
          "type": "number",
          "default": 0,
          "desc": "0 为左N右S，1 为左S右N"
        },
        {
          "key": "showLabels",
          "type": "boolean",
          "default": true,
          "desc": "是否显示 N / S 极字样"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": "polarity",
      "camera": [
        2.2,
        2.2,
        3.9
      ],
      "target": [
        0,
        1.05,
        0
      ],
      "usedInCount": 2,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "magnetic-compass",
      "exportName": "MagneticCompass",
      "zhName": "小磁针（指南针）",
      "category": "electricity",
      "categoryZh": "电学与磁学",
      "discipline": "physics",
      "sourceSymbol": "k",
      "author": "extracted",
      "description": "含黄铜表圈、0°/90°/180°/270° 刻度盘、透明玻璃罩与红 N/蓝 S 菱形磁针的小磁针组件",
      "defaults": {
        "angle": 0.4
      },
      "propsSchema": [
        {
          "key": "angle",
          "type": "number",
          "default": 0.4,
          "desc": "磁针偏转角（弧度）"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        1.6,
        2.3,
        3.6
      ],
      "target": [
        0,
        0.95,
        0
      ],
      "usedInCount": 2,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "copper-wire",
      "exportName": "CopperWire",
      "zhName": "3D 裸铜连接导线",
      "category": "electricity",
      "categoryZh": "电学与磁学",
      "discipline": "physics",
      "sourceSymbol": "or",
      "author": "extracted",
      "description": "沿空间样条控制点平滑弯折的三维铜质电路导线",
      "defaults": {
        "points": [
          [
            -0.9,
            0.15,
            0.2
          ],
          [
            -0.3,
            0.35,
            -0.1
          ],
          [
            0.4,
            0.28,
            0.25
          ],
          [
            0.95,
            0.15,
            0
          ]
        ],
        "color": "#b34837",
        "radius": 0.025
      },
      "propsSchema": [
        {
          "key": "points",
          "type": "vec3[]",
          "default": [
            [
              -0.9,
              0.15,
              0.2
            ],
            [
              0.95,
              0.15,
              0
            ]
          ],
          "desc": "三维控制点序列"
        },
        {
          "key": "color",
          "type": "string",
          "default": "#b34837",
          "desc": "铜线颜色"
        },
        {
          "key": "radius",
          "type": "number",
          "default": 0.025,
          "desc": "导线半径"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        2,
        2.1,
        3.8
      ],
      "target": [
        0,
        0.95,
        0
      ],
      "usedInCount": 3,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "insulated-wire",
      "exportName": "InsulatedWire",
      "zhName": "3D 绝缘外皮导线",
      "category": "electricity",
      "categoryZh": "电学与磁学",
      "discipline": "physics",
      "sourceSymbol": "qt",
      "author": "extracted",
      "description": "带哑光绝缘外皮的平滑弯折样条电路导线",
      "defaults": {
        "points": [
          [
            -0.9,
            0.12,
            0.2
          ],
          [
            -0.2,
            0.32,
            -0.2
          ],
          [
            0.4,
            0.22,
            0.25
          ],
          [
            0.95,
            0.12,
            0
          ]
        ],
        "color": "#263642",
        "radius": 0.027
      },
      "propsSchema": [
        {
          "key": "points",
          "type": "vec3[]",
          "default": [
            [
              -0.9,
              0.12,
              0.2
            ],
            [
              0.95,
              0.12,
              0
            ]
          ],
          "desc": "三维控制点序列"
        },
        {
          "key": "color",
          "type": "string",
          "default": "#263642",
          "desc": "绝缘皮颜色"
        },
        {
          "key": "radius",
          "type": "number",
          "default": 0.027,
          "desc": "线径"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        2,
        2.1,
        3.8
      ],
      "target": [
        0,
        0.95,
        0
      ],
      "usedInCount": 4,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "circuit-terminal",
      "exportName": "CircuitTerminal",
      "zhName": "可点击正负接线柱",
      "category": "electricity",
      "categoryZh": "电学与磁学",
      "discipline": "physics",
      "sourceSymbol": "an",
      "author": "extracted",
      "description": "支持点击选中高亮光环的交互式正/负极端子柱",
      "defaults": {
        "positive": true,
        "selected": false
      },
      "propsSchema": [
        {
          "key": "positive",
          "type": "boolean",
          "default": true,
          "desc": "true 为红色正极，false 为黑色负极"
        },
        {
          "key": "selected",
          "type": "boolean",
          "default": false,
          "desc": "是否处于连线选中高亮状态"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": "selected",
      "camera": [
        1.6,
        2,
        3.6
      ],
      "target": [
        0,
        0.95,
        0
      ],
      "usedInCount": 3,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "binding-post",
      "exportName": "BindingPost",
      "zhName": "面板红黑接线柱",
      "category": "electricity",
      "categoryZh": "电学与磁学",
      "discipline": "physics",
      "sourceSymbol": "wo",
      "author": "extracted",
      "description": "紧凑金属红/黑面板接线柱",
      "defaults": {
        "positive": true,
        "front": false
      },
      "propsSchema": [
        {
          "key": "positive",
          "type": "boolean",
          "default": true,
          "desc": "true 红正 / false 黑负"
        },
        {
          "key": "front",
          "type": "boolean",
          "default": false,
          "desc": "是否朝前水平安装"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        1.6,
        2,
        3.6
      ],
      "target": [
        0,
        0.9,
        0
      ],
      "usedInCount": 3,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "terminal-block",
      "exportName": "TerminalBlock",
      "zhName": "元器件绝缘接线座",
      "category": "electricity",
      "categoryZh": "电学与磁学",
      "discipline": "physics",
      "sourceSymbol": "Sa",
      "author": "extracted",
      "description": "深灰圆角绝缘电学器件安装底座",
      "defaults": {
        "width": 0.45,
        "depth": 0.55
      },
      "propsSchema": [
        {
          "key": "width",
          "type": "number",
          "default": 0.45,
          "desc": "宽度"
        },
        {
          "key": "depth",
          "type": "number",
          "default": 0.55,
          "desc": "深度"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        1.8,
        2,
        3.6
      ],
      "target": [
        0,
        0.9,
        0
      ],
      "usedInCount": 3,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "spring-dynamometer",
      "exportName": "SpringDynamometer",
      "zhName": "弹簧测力计",
      "category": "mechanics",
      "categoryZh": "力学与测量",
      "discipline": "physics",
      "sourceSymbol": "Bs",
      "author": "extracted",
      "description": "带牛顿刻度面板、动态拉伸螺旋弹簧、红色指示游标、吊环与下挂钩的 3D 弹簧测力计",
      "defaults": {
        "value": 4.5,
        "max": 10
      },
      "propsSchema": [
        {
          "key": "value",
          "type": "number",
          "default": 4.5,
          "desc": "受力示数 (N)"
        },
        {
          "key": "max",
          "type": "number",
          "default": 10,
          "desc": "最大量程 (N)"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        2.2,
        2.6,
        4.4
      ],
      "target": [
        0,
        1.35,
        0
      ],
      "usedInCount": 17,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "dynamometer-hook",
      "exportName": "DynamometerHook",
      "zhName": "水平拉力测力计挂钩头",
      "category": "mechanics",
      "categoryZh": "力学与测量",
      "discipline": "physics",
      "sourceSymbol": "Cn",
      "author": "extracted",
      "description": "用于水平木块/滑轮匀速拉动实验的卧式弹簧测力计组件",
      "defaults": {
        "value": 4.2,
        "max": 10,
        "direction": 1
      },
      "propsSchema": [
        {
          "key": "value",
          "type": "number",
          "default": 4.2,
          "desc": "拉力示数 (N)"
        },
        {
          "key": "max",
          "type": "number",
          "default": 10,
          "desc": "最大量程 (N)"
        },
        {
          "key": "direction",
          "type": "number",
          "default": 1,
          "desc": "水平拉伸方向（1 或 -1）"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        2.4,
        2.2,
        4
      ],
      "target": [
        0.5,
        1,
        0
      ],
      "usedInCount": 5,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "scale-ruler",
      "exportName": "ScaleRuler",
      "zhName": "毫米/厘米刻度直尺",
      "category": "mechanics",
      "categoryZh": "力学与测量",
      "discipline": "physics",
      "sourceSymbol": "Le",
      "author": "extracted",
      "description": "CanvasTexture 高清毫米/厘米分度直尺",
      "defaults": {
        "length": 3.4,
        "max": 50,
        "unit": "cm",
        "vertical": false,
        "reverse": false
      },
      "propsSchema": [
        {
          "key": "length",
          "type": "number",
          "default": 3.4,
          "desc": "几何长度"
        },
        {
          "key": "max",
          "type": "number",
          "default": 50,
          "desc": "最大刻度数值"
        },
        {
          "key": "unit",
          "type": "string",
          "default": "cm",
          "desc": "刻度单位"
        },
        {
          "key": "vertical",
          "type": "boolean",
          "default": false,
          "desc": "是否竖直放置"
        },
        {
          "key": "reverse",
          "type": "boolean",
          "default": false,
          "desc": "是否反向标注"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        2.3,
        2.4,
        4.1
      ],
      "target": [
        0,
        1,
        0
      ],
      "usedInCount": 42,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "metric-rail-scale",
      "exportName": "MetricRailScale",
      "zhName": "导轨游标标尺",
      "category": "mechanics",
      "categoryZh": "力学与测量",
      "discipline": "physics",
      "sourceSymbol": "t1",
      "author": "extracted",
      "description": "带红色位置指示针的水平导轨标尺组件",
      "defaults": {
        "zero": -1.4,
        "length": 2.8,
        "max": 100,
        "y": 0.04,
        "z": 0,
        "pointer": 0.2
      },
      "propsSchema": [
        {
          "key": "zero",
          "type": "number",
          "default": -1.4,
          "desc": "零刻度 X 坐标"
        },
        {
          "key": "length",
          "type": "number",
          "default": 2.8,
          "desc": "标尺长度"
        },
        {
          "key": "max",
          "type": "number",
          "default": 100,
          "desc": "满刻度值 (cm)"
        },
        {
          "key": "pointer",
          "type": "number",
          "default": 0.2,
          "desc": "当前红色指针位置"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        2.2,
        2.2,
        4
      ],
      "target": [
        0,
        0.9,
        0
      ],
      "usedInCount": 4,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "pan-balance",
      "exportName": "PanBalance",
      "zhName": "托盘天平",
      "category": "mechanics",
      "categoryZh": "力学与测量",
      "discipline": "physics",
      "sourceSymbol": "$f",
      "author": "extracted",
      "description": "完整独立托盘天平：底座、立柱、分度盘指针、横梁平衡螺母、游码标尺与左右金属托盘砝码",
      "defaults": {
        "mass": 120,
        "weights": 120,
        "rider": 0
      },
      "propsSchema": [
        {
          "key": "mass",
          "type": "number",
          "default": 120,
          "desc": "左盘被测物质量 (g)"
        },
        {
          "key": "weights",
          "type": "number",
          "default": 120,
          "desc": "右盘砝码总质量 (g)"
        },
        {
          "key": "rider",
          "type": "number",
          "default": 0,
          "desc": "游码示数 0~5 (g)"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        2.8,
        3,
        5.2
      ],
      "target": [
        0,
        1.55,
        0
      ],
      "usedInCount": 1,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "balance-dial-scale",
      "exportName": "BalanceDialScale",
      "zhName": "天平分度盘/游码标尺板",
      "category": "mechanics",
      "categoryZh": "力学与测量",
      "discipline": "physics",
      "sourceSymbol": "$f",
      "author": "extracted",
      "description": "天平横梁上的高精度标尺刻度牌",
      "defaults": {
        "dial": false
      },
      "propsSchema": [
        {
          "key": "dial",
          "type": "boolean",
          "default": false,
          "desc": "true 为指针分度盘，false 为 0~5g 游码标尺"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        2,
        2.1,
        3.8
      ],
      "target": [
        0,
        1.2,
        0
      ],
      "usedInCount": 1,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "brass-weight",
      "exportName": "BrassWeight",
      "zhName": "金属砝码",
      "category": "mechanics",
      "categoryZh": "力学与测量",
      "discipline": "physics",
      "sourceSymbol": "ws",
      "author": "extracted",
      "description": "带顶盖提钮与克数激光雕刻标签的黄铜实验砝码",
      "defaults": {
        "grams": 100,
        "scale": 1.5
      },
      "propsSchema": [
        {
          "key": "grams",
          "type": "number",
          "default": 100,
          "desc": "砝码质量标注 (g)"
        },
        {
          "key": "scale",
          "type": "number",
          "default": 1.5,
          "desc": "模型比例缩放"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        1.6,
        2,
        3.6
      ],
      "target": [
        0,
        0.95,
        0
      ],
      "usedInCount": 18,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "hooked-weights",
      "exportName": "HookedWeights",
      "zhName": "金属钩码串",
      "category": "mechanics",
      "categoryZh": "力学与测量",
      "discipline": "physics",
      "sourceSymbol": "fm",
      "author": "extracted",
      "description": "可串联悬挂多个 50g 钩码的竖直挂钩组合件",
      "defaults": {
        "count": 3
      },
      "propsSchema": [
        {
          "key": "count",
          "type": "number",
          "default": 3,
          "desc": "串联钩码个数"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        1.8,
        2.1,
        3.8
      ],
      "target": [
        0,
        1.2,
        0
      ],
      "usedInCount": 1,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "stacked-weight",
      "exportName": "StackedWeight",
      "zhName": "方形/叠放配重砝码块",
      "category": "mechanics",
      "categoryZh": "力学与测量",
      "discipline": "physics",
      "sourceSymbol": "wi",
      "author": "extracted",
      "description": "用于力学小车或木块加压配重的金属砝码块",
      "defaults": {
        "top": 0,
        "grams": 200
      },
      "propsSchema": [
        {
          "key": "top",
          "type": "number",
          "default": 0,
          "desc": "叠加高度偏移"
        },
        {
          "key": "grams",
          "type": "number",
          "default": 200,
          "desc": "配重克数 (g)"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        1.8,
        2,
        3.6
      ],
      "target": [
        0,
        0.95,
        0
      ],
      "usedInCount": 4,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "pulley",
      "exportName": "Pulley",
      "zhName": "滑轮组件（定/动滑轮）",
      "category": "mechanics",
      "categoryZh": "力学与测量",
      "discipline": "physics",
      "sourceSymbol": "gu",
      "author": "extracted",
      "description": "带金属轮槽与框架轴孔的 3D 滑轮组件",
      "defaults": {
        "angle": 0.4,
        "horizontal": false,
        "moving": false
      },
      "propsSchema": [
        {
          "key": "angle",
          "type": "number",
          "default": 0.4,
          "desc": "轮盘转动角"
        },
        {
          "key": "horizontal",
          "type": "boolean",
          "default": false,
          "desc": "是否水平放置"
        },
        {
          "key": "moving",
          "type": "boolean",
          "default": false,
          "desc": "动滑轮双挂钩模式"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        2,
        2.2,
        3.8
      ],
      "target": [
        0,
        1.15,
        0
      ],
      "usedInCount": 3,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "pendulum-bob-assembly",
      "exportName": "PendulumBobAssembly",
      "zhName": "单摆摆球与摆线组件",
      "category": "mechanics",
      "categoryZh": "力学与测量",
      "discipline": "physics",
      "sourceSymbol": "q4",
      "author": "extracted",
      "description": "包含悬点、摆线、金属摆球与摆弧参考线的单摆摆锤组件",
      "defaults": {
        "length": 1,
        "angle": 0.25,
        "guide": true,
        "showBob": true
      },
      "propsSchema": [
        {
          "key": "length",
          "type": "number",
          "default": 1,
          "desc": "等效摆长比例"
        },
        {
          "key": "angle",
          "type": "number",
          "default": 0.25,
          "desc": "摆角（弧度）"
        },
        {
          "key": "guide",
          "type": "boolean",
          "default": true,
          "desc": "显示摆动轨迹弧线"
        },
        {
          "key": "showBob",
          "type": "boolean",
          "default": true,
          "desc": "显示金属摆球"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        2.5,
        2.6,
        4.5
      ],
      "target": [
        0,
        1.4,
        0
      ],
      "usedInCount": 1,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "lever-beam",
      "exportName": "LeverBeam",
      "zhName": "带刻度杠杆横梁",
      "category": "mechanics",
      "categoryZh": "力学与测量",
      "discipline": "physics",
      "sourceSymbol": "J4",
      "author": "extracted",
      "description": "含等分刻线、左右平衡螺母与挂载挂钩的杠杆横梁组件",
      "defaults": {
        "leftMass": 2,
        "rightMass": 2,
        "leftArm": 0.6,
        "rightArm": 0.6,
        "tilt": 0
      },
      "propsSchema": [
        {
          "key": "leftMass",
          "type": "number",
          "default": 2,
          "desc": "左侧钩码数"
        },
        {
          "key": "rightMass",
          "type": "number",
          "default": 2,
          "desc": "右侧钩码数"
        },
        {
          "key": "leftArm",
          "type": "number",
          "default": 0.6,
          "desc": "左侧力臂"
        },
        {
          "key": "rightArm",
          "type": "number",
          "default": 0.6,
          "desc": "右侧力臂"
        },
        {
          "key": "tilt",
          "type": "number",
          "default": 0,
          "desc": "横梁倾角（弧度）"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        2.5,
        2.8,
        4.8
      ],
      "target": [
        0,
        1.7,
        0
      ],
      "usedInCount": 1,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "dynamics-cart",
      "exportName": "DynamicsCart",
      "zhName": "力学滑轨小车",
      "category": "mechanics",
      "categoryZh": "力学与测量",
      "discipline": "physics",
      "sourceSymbol": "hc",
      "author": "extracted",
      "description": "高精度金属导轨小车，可叠加配重、遮光片与风帆模块",
      "defaults": {
        "fan": false,
        "angle": 0,
        "weights": 2,
        "flag": true,
        "travel": 0
      },
      "propsSchema": [
        {
          "key": "fan",
          "type": "boolean",
          "default": false,
          "desc": "是否安装反冲风扇组件"
        },
        {
          "key": "weights",
          "type": "number",
          "default": 2,
          "desc": "车上配重块数量"
        },
        {
          "key": "flag",
          "type": "boolean",
          "default": true,
          "desc": "是否安装光电门挡光片"
        },
        {
          "key": "travel",
          "type": "number",
          "default": 0,
          "desc": "位移距离（控制车轮转动）"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        2,
        2.2,
        3.8
      ],
      "target": [
        0,
        1,
        0
      ],
      "usedInCount": 3,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "wheeled-cart",
      "exportName": "WheeledCart",
      "zhName": "四轮摩擦实验小车",
      "category": "mechanics",
      "categoryZh": "力学与测量",
      "discipline": "physics",
      "sourceSymbol": "W5",
      "author": "extracted",
      "description": "可用于斜面滑动、牛顿第一定律惯性演示的四轮小车",
      "defaults": {
        "length": 0.45,
        "width": 0.28,
        "wheelRadius": 0.055,
        "deck": 0.16
      },
      "propsSchema": [
        {
          "key": "length",
          "type": "number",
          "default": 0.45,
          "desc": "车身长度"
        },
        {
          "key": "width",
          "type": "number",
          "default": 0.28,
          "desc": "车身宽度"
        },
        {
          "key": "wheelRadius",
          "type": "number",
          "default": 0.055,
          "desc": "车轮半径"
        },
        {
          "key": "deck",
          "type": "number",
          "default": 0.16,
          "desc": "载物平台高度"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        1.9,
        2,
        3.6
      ],
      "target": [
        0,
        0.9,
        0
      ],
      "usedInCount": 2,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "tilted-ramp",
      "exportName": "TiltedRamp",
      "zhName": "可倾角斜面轨道",
      "category": "mechanics",
      "categoryZh": "力学与测量",
      "discipline": "physics",
      "sourceSymbol": "oh",
      "author": "extracted",
      "description": "力学铝合金导轨与卡槽滑道",
      "defaults": {
        "angle": 0.14
      },
      "propsSchema": [
        {
          "key": "angle",
          "type": "number",
          "default": 0.14,
          "desc": "斜面倾角（弧度）"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        2.8,
        2.6,
        5.2
      ],
      "target": [
        0,
        1,
        0
      ],
      "usedInCount": 3,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "ticker-timer",
      "exportName": "TickerTimer",
      "zhName": "电磁打点计时器与纸带",
      "category": "mechanics",
      "categoryZh": "力学与测量",
      "discipline": "physics",
      "sourceSymbol": "mb",
      "author": "extracted",
      "description": "包含电磁打点计时器机身、限位框、铭牌及纸带点迹的完整计时组件（源自 high-phys-ticker）",
      "defaults": {
        "points": [
          0.05,
          0.12,
          0.22,
          0.35,
          0.51,
          0.7
        ]
      },
      "propsSchema": [
        {
          "key": "points",
          "type": "number[]",
          "default": [
            0.05,
            0.12,
            0.22,
            0.35,
            0.51,
            0.7
          ],
          "desc": "打点序列归一化位置"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        2.6,
        2.3,
        4.4
      ],
      "target": [
        0,
        0.95,
        0
      ],
      "usedInCount": 1,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "paper-tape",
      "exportName": "PaperTape",
      "zhName": "打点计时器纸带点迹",
      "category": "mechanics",
      "categoryZh": "力学与测量",
      "discipline": "physics",
      "sourceSymbol": "mb",
      "author": "extracted",
      "description": "带连续黑色点与红色最新计数点的测量纸带",
      "defaults": {
        "points": [
          0.1,
          0.22,
          0.38,
          0.58,
          0.82
        ],
        "end": 0.58
      },
      "propsSchema": [
        {
          "key": "points",
          "type": "number[]",
          "default": [
            0.1,
            0.22,
            0.38,
            0.58,
            0.82
          ],
          "desc": "各点位置比例"
        },
        {
          "key": "end",
          "type": "number",
          "default": 0.58,
          "desc": "纸带末端横坐标"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        2.4,
        2.2,
        4.2
      ],
      "target": [
        0,
        0.9,
        0
      ],
      "usedInCount": 1,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "barometer-tube",
      "exportName": "BarometerTube",
      "zhName": "托里拆利水银柱液柱管",
      "category": "mechanics",
      "categoryZh": "力学与测量",
      "discipline": "physics",
      "sourceSymbol": "kw",
      "author": "extracted",
      "description": "支持倾斜变形贴合倾斜气压管斜面的液态金属水银柱模型",
      "defaults": {
        "length": 1.8,
        "angle": 0
      },
      "propsSchema": [
        {
          "key": "length",
          "type": "number",
          "default": 1.8,
          "desc": "液柱高度"
        },
        {
          "key": "angle",
          "type": "number",
          "default": 0,
          "desc": "玻璃管倾斜角（弧度）"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        2.2,
        2.6,
        4.2
      ],
      "target": [
        0,
        1.35,
        0
      ],
      "usedInCount": 1,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "retort-stand",
      "exportName": "RetortStand",
      "zhName": "物理通用铁架台",
      "category": "mechanics",
      "categoryZh": "力学与测量",
      "discipline": "physics",
      "sourceSymbol": "Mo",
      "author": "extracted",
      "description": "物理机械与悬挂实验用铸铁底座+不锈钢立柱横臂铁架台",
      "defaults": {
        "height": 2.6,
        "arm": 0.9
      },
      "propsSchema": [
        {
          "key": "height",
          "type": "number",
          "default": 2.6,
          "desc": "竖直立柱高度"
        },
        {
          "key": "arm",
          "type": "number",
          "default": 0.9,
          "desc": "横臂长度"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        2.4,
        2.8,
        4.8
      ],
      "target": [
        0.3,
        1.45,
        0
      ],
      "usedInCount": 9,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "support-base",
      "exportName": "SupportBase",
      "zhName": "器材防滑支座",
      "category": "mechanics",
      "categoryZh": "力学与测量",
      "discipline": "physics",
      "sourceSymbol": "yx",
      "author": "extracted",
      "description": "黑色垫脚绝缘防滑滑台支座",
      "defaults": {
        "width": 1
      },
      "propsSchema": [
        {
          "key": "width",
          "type": "number",
          "default": 1,
          "desc": "底座宽度"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        1.8,
        2,
        3.6
      ],
      "target": [
        0,
        0.9,
        0
      ],
      "usedInCount": 2,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "support-bracket",
      "exportName": "SupportBracket",
      "zhName": "导轨立柱卡扣架",
      "category": "mechanics",
      "categoryZh": "力学与测量",
      "discipline": "physics",
      "sourceSymbol": "Ls",
      "author": "extracted",
      "description": "金属小卡扣与微调固定支架",
      "defaults": {
        "front": false
      },
      "propsSchema": [
        {
          "key": "front",
          "type": "boolean",
          "default": false,
          "desc": "卡槽朝向"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        1.6,
        2,
        3.6
      ],
      "target": [
        0,
        0.9,
        0
      ],
      "usedInCount": 7,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "knob-wheel",
      "exportName": "KnobWheel",
      "zhName": "滚花刻度旋钮",
      "category": "mechanics",
      "categoryZh": "力学与测量",
      "discipline": "physics",
      "sourceSymbol": "rh",
      "author": "extracted",
      "description": "带白色指针刻线的实验调节旋钮",
      "defaults": {
        "color": "#2b3a43",
        "radius": 0.24,
        "axis": "y",
        "index": 0
      },
      "propsSchema": [
        {
          "key": "color",
          "type": "string",
          "default": "#2b3a43",
          "desc": "旋钮外观颜色"
        },
        {
          "key": "radius",
          "type": "number",
          "default": 0.24,
          "desc": "旋钮半径"
        },
        {
          "key": "axis",
          "type": "string",
          "default": "y",
          "desc": "轴向 'y' / 'z'"
        },
        {
          "key": "index",
          "type": "number",
          "default": 0,
          "desc": "刻线索引"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        1.6,
        2,
        3.6
      ],
      "target": [
        0,
        0.9,
        0
      ],
      "usedInCount": 3,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "convex-lens",
      "exportName": "ConvexLens",
      "zhName": "双凸玻璃透镜与镜架",
      "category": "optics",
      "categoryZh": "光学仪器",
      "discipline": "physics",
      "sourceSymbol": "yu",
      "author": "extracted",
      "description": "光学折射玻璃双凸透镜 + 黄铜双环形镜框 + 可升降滑块立柱支架（源自 lens 场景）",
      "defaults": {},
      "propsSchema": [
        {
          "key": "at",
          "type": "vec3",
          "default": [
            0,
            0,
            0
          ],
          "desc": "空间坐标位置"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        2.4,
        2.7,
        4.5
      ],
      "target": [
        0,
        1.5,
        0
      ],
      "usedInCount": 1,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "optical-bench",
      "exportName": "OpticalBench",
      "zhName": "光学光具座导轨",
      "category": "optics",
      "categoryZh": "光学仪器",
      "discipline": "physics",
      "sourceSymbol": "Ww",
      "author": "extracted",
      "description": "含双平行金属导轨、120cm 高精度黄铜刻度尺与两端调平底座的光学实验光具座",
      "defaults": {},
      "propsSchema": [
        {
          "key": "at",
          "type": "vec3",
          "default": [
            0,
            0,
            0
          ],
          "desc": "位置偏移"
        }
      ],
      "showBench": false,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0,
        2.2,
        7.6
      ],
      "target": [
        0,
        0.35,
        0
      ],
      "usedInCount": 1,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "optical-candle",
      "exportName": "OpticalCandle",
      "zhName": "光学实验烛台与蜡烛",
      "category": "optics",
      "categoryZh": "光学仪器",
      "discipline": "physics",
      "sourceSymbol": "Yw",
      "author": "extracted",
      "description": "自带黄铜滑块立柱支架、融蜡泪滴蜡柱与摇曳烛焰光源的光学物像实验蜡烛",
      "defaults": {},
      "propsSchema": [
        {
          "key": "at",
          "type": "vec3",
          "default": [
            0,
            0,
            0
          ],
          "desc": "位置偏移"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        2.2,
        2.6,
        4.3
      ],
      "target": [
        0,
        1.5,
        0
      ],
      "usedInCount": 1,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "optical-flame",
      "exportName": "OpticalFlame",
      "zhName": "光学动态烛焰与光晕",
      "category": "optics",
      "categoryZh": "光学仪器",
      "discipline": "physics",
      "sourceSymbol": "Vw",
      "author": "extracted",
      "description": "带发光精灵、径向光晕与点光源的实时摇曳烛焰组件",
      "defaults": {},
      "propsSchema": [
        {
          "key": "at",
          "type": "vec3",
          "default": [
            0,
            0,
            0
          ],
          "desc": "位置偏移"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        2,
        2.2,
        3.8
      ],
      "target": [
        0,
        1.35,
        0
      ],
      "usedInCount": 1,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "brass-optical-stand",
      "exportName": "BrassOpticalStand",
      "zhName": "黄铜光学立柱滑块支架",
      "category": "optics",
      "categoryZh": "光学仪器",
      "discipline": "physics",
      "sourceSymbol": "yu",
      "author": "extracted",
      "description": "配滚花锁紧手轮与指示指针的光具座黄铜滑块底座",
      "defaults": {
        "top": 1.4
      },
      "propsSchema": [
        {
          "key": "top",
          "type": "number",
          "default": 1.4,
          "desc": "支杆顶部高度"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        2,
        2.2,
        3.8
      ],
      "target": [
        0,
        1.15,
        0
      ],
      "usedInCount": 1,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "point-light-candle",
      "exportName": "PointLightCandle",
      "zhName": "针孔/折射点光源蜡烛",
      "category": "optics",
      "categoryZh": "光学仪器",
      "discipline": "physics",
      "sourceSymbol": "mm",
      "author": "extracted",
      "description": "紧凑桌面蜡烛光源体，含底座与点光源发光焰尖",
      "defaults": {
        "height": 1.1
      },
      "propsSchema": [
        {
          "key": "height",
          "type": "number",
          "default": 1.1,
          "desc": "光源中心高度"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        1.8,
        2.2,
        3.8
      ],
      "target": [
        0,
        1.25,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "plane-mirror",
      "exportName": "PlaneMirror",
      "zhName": "半透平面玻璃镜",
      "category": "optics",
      "categoryZh": "光学仪器",
      "discipline": "physics",
      "sourceSymbol": "R",
      "author": "extracted",
      "description": "光学成像实验专用半透明镀膜玻璃板与木质立柱固定架（源自 mirror 场景）",
      "defaults": {},
      "propsSchema": [
        {
          "key": "at",
          "type": "vec3",
          "default": [
            0,
            0,
            0
          ],
          "desc": "位置偏移"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        2.8,
        2.9,
        4.8
      ],
      "target": [
        0,
        1.5,
        0
      ],
      "usedInCount": 2,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "triangular-prism",
      "exportName": "TriangularPrism",
      "zhName": "光学等边三棱镜与载物台",
      "category": "optics",
      "categoryZh": "光学仪器",
      "discipline": "physics",
      "sourceSymbol": "R",
      "author": "extracted",
      "description": "色散折射透明等边三角形玻璃三棱镜与精密旋台底座（源自 prism 场景）",
      "defaults": {
        "ior": 1.52
      },
      "propsSchema": [
        {
          "key": "ior",
          "type": "number",
          "default": 1.52,
          "desc": "玻璃折射率（默认冕牌玻璃 1.52）"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        2.7,
        2.8,
        4.9
      ],
      "target": [
        0,
        1.55,
        0
      ],
      "usedInCount": 1,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "alcohol-lamp",
      "exportName": "AlcoholLamp",
      "zhName": "酒精灯",
      "category": "chemistry",
      "categoryZh": "化学器皿与加热",
      "discipline": "chemistry",
      "sourceSymbol": "f0",
      "author": "extracted",
      "description": "含灯体玻璃、酒精液面、灯芯、玻璃灯帽及三层实时摇曳火焰的酒精灯（点击可开关点燃）",
      "defaults": {
        "on": true
      },
      "propsSchema": [
        {
          "key": "on",
          "type": "boolean",
          "default": true,
          "desc": "是否点燃（false 显示玻璃灯帽）"
        },
        {
          "key": "time",
          "type": "object|number",
          "default": null,
          "desc": "用于驱使火焰摇曳的时钟引用"
        }
      ],
      "showBench": true,
      "needsTime": true,
      "interactiveToggle": "on",
      "camera": [
        1.8,
        2.2,
        3.8
      ],
      "target": [
        0,
        1.15,
        0
      ],
      "usedInCount": 6,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "flame",
      "exportName": "Flame",
      "zhName": "三层发光动态火焰",
      "category": "chemistry",
      "categoryZh": "化学器皿与加热",
      "discipline": "chemistry",
      "sourceSymbol": "Ar",
      "author": "extracted",
      "description": "实时呼吸闪烁的焰心、内焰、外焰与橙黄色点光源照明组件",
      "defaults": {
        "on": true,
        "size": 1.5
      },
      "propsSchema": [
        {
          "key": "on",
          "type": "boolean",
          "default": true,
          "desc": "是否点亮"
        },
        {
          "key": "size",
          "type": "number",
          "default": 1.5,
          "desc": "火焰尺寸缩放"
        }
      ],
      "showBench": true,
      "needsTime": true,
      "interactiveToggle": null,
      "camera": [
        1.6,
        2,
        3.6
      ],
      "target": [
        0,
        1,
        0
      ],
      "usedInCount": 15,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "hot-plate-heater",
      "exportName": "HotPlateHeater",
      "zhName": "控温电热板加热台",
      "category": "chemistry",
      "categoryZh": "化学器皿与加热",
      "discipline": "chemistry",
      "sourceSymbol": "x0",
      "author": "extracted",
      "description": "实验室台式加热板，开启时加热盘面发红光热辐射效应（可点击切换）",
      "defaults": {
        "on": true
      },
      "propsSchema": [
        {
          "key": "on",
          "type": "boolean",
          "default": true,
          "desc": "是否通电红热加热"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": "on",
      "camera": [
        2,
        2.2,
        3.8
      ],
      "target": [
        0,
        0.95,
        0
      ],
      "usedInCount": 6,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "glass-vessel",
      "exportName": "GlassVessel",
      "zhName": "玻璃反应容器 / 烧杯",
      "category": "chemistry",
      "categoryZh": "化学器皿与加热",
      "discipline": "chemistry",
      "sourceSymbol": "Pe",
      "author": "extracted",
      "description": "高透物理材质玻璃圆筒/反应烧杯，支持嵌套液体、固体粒子与气泡效果",
      "defaults": {
        "radius": 0.65,
        "height": 1.7,
        "closedTop": false
      },
      "propsSchema": [
        {
          "key": "radius",
          "type": "number",
          "default": 0.65,
          "desc": "容器半径"
        },
        {
          "key": "height",
          "type": "number",
          "default": 1.7,
          "desc": "容器高度"
        },
        {
          "key": "closedTop",
          "type": "boolean",
          "default": false,
          "desc": "是否封闭顶面"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        2,
        2.3,
        4
      ],
      "target": [
        0,
        1.35,
        0
      ],
      "usedInCount": 38,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "conical-flask",
      "exportName": "ConicalFlask",
      "zhName": "锥形瓶",
      "category": "chemistry",
      "categoryZh": "化学器皿与加热",
      "discipline": "chemistry",
      "sourceSymbol": "Xo",
      "author": "extracted",
      "description": "标准埃伦迈耶锥形瓶，带窄瓶颈磨砂口与液面显示",
      "defaults": {
        "fill": 0.55,
        "color": "#9cc4d1"
      },
      "propsSchema": [
        {
          "key": "fill",
          "type": "number",
          "default": 0.55,
          "desc": "溶液填充比例 0~1"
        },
        {
          "key": "color",
          "type": "string",
          "default": "#9cc4d1",
          "desc": "溶液颜色"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        2,
        2.3,
        4
      ],
      "target": [
        0,
        1.3,
        0
      ],
      "usedInCount": 8,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "distillation-flask",
      "exportName": "DistillationFlask",
      "zhName": "圆底蒸馏烧瓶",
      "category": "chemistry",
      "categoryZh": "化学器皿与加热",
      "discipline": "chemistry",
      "sourceSymbol": "g5",
      "author": "extracted",
      "description": "含沸石与溶液的球底长颈蒸馏烧瓶",
      "defaults": {
        "fill": 0.55
      },
      "propsSchema": [
        {
          "key": "fill",
          "type": "number",
          "default": 0.55,
          "desc": "液体充盈度 0~1"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        2.1,
        2.4,
        4.2
      ],
      "target": [
        0,
        1.4,
        0
      ],
      "usedInCount": 2,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "gas-jar",
      "exportName": "GasJar",
      "zhName": "集气瓶与毛玻璃片",
      "category": "chemistry",
      "categoryZh": "化学器皿与加热",
      "discipline": "chemistry",
      "sourceSymbol": "Nx",
      "author": "extracted",
      "description": "磨砂瓶口配玻璃盖片与液封效果的标准集气瓶",
      "defaults": {
        "radius": 0.75,
        "fill": 0.5,
        "color": "#9ebfca"
      },
      "propsSchema": [
        {
          "key": "radius",
          "type": "number",
          "default": 0.75,
          "desc": "集气瓶半径"
        },
        {
          "key": "fill",
          "type": "number",
          "default": 0.5,
          "desc": "气体或水位填充比例"
        },
        {
          "key": "color",
          "type": "string",
          "default": "#9ebfca",
          "desc": "气体/液体染色"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        2.1,
        2.4,
        4.1
      ],
      "target": [
        0,
        1.35,
        0
      ],
      "usedInCount": 3,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "reaction-beaker",
      "exportName": "ReactionBeaker",
      "zhName": "敞口实验烧杯",
      "category": "chemistry",
      "categoryZh": "化学器皿与加热",
      "discipline": "chemistry",
      "sourceSymbol": "bn",
      "author": "extracted",
      "description": "化学反应常用敞口定量烧杯，支持包嵌其它玻璃器皿",
      "defaults": {
        "fill": 0.55,
        "color": "#9abec7"
      },
      "propsSchema": [
        {
          "key": "fill",
          "type": "number",
          "default": 0.55,
          "desc": "盛液量"
        },
        {
          "key": "color",
          "type": "string",
          "default": "#9abec7",
          "desc": "溶液颜色"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        2,
        2.3,
        4
      ],
      "target": [
        0,
        1.25,
        0
      ],
      "usedInCount": 6,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "glass-tank",
      "exportName": "GlassTank",
      "zhName": "透明玻璃水槽",
      "category": "chemistry",
      "categoryZh": "化学器皿与加热",
      "discipline": "chemistry",
      "sourceSymbol": "jn",
      "author": "extracted",
      "description": "菲涅尔玻璃材质方形水槽，常用于浮力、排水集气与阿基米德实验",
      "defaults": {
        "width": 1.8,
        "height": 1.6,
        "depth": 1.3,
        "level": 1.1
      },
      "propsSchema": [
        {
          "key": "width",
          "type": "number",
          "default": 1.8,
          "desc": "宽度"
        },
        {
          "key": "height",
          "type": "number",
          "default": 1.6,
          "desc": "槽体总高"
        },
        {
          "key": "depth",
          "type": "number",
          "default": 1.3,
          "desc": "前后深度"
        },
        {
          "key": "level",
          "type": "number",
          "default": 1.1,
          "desc": "内部液位高度"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        2.4,
        2.4,
        4.2
      ],
      "target": [
        0,
        1.25,
        0
      ],
      "usedInCount": 4,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "graduated-cylinder",
      "exportName": "GraduatedCylinder",
      "zhName": "带刻度量筒 / 集气筒",
      "category": "chemistry",
      "categoryZh": "化学器皿与加热",
      "discipline": "chemistry",
      "sourceSymbol": "Oa",
      "author": "extracted",
      "description": "带高清 mL 刻度贴图量筒/集气定量玻璃筒",
      "defaults": {
        "radius": 0.55,
        "height": 2,
        "capacity": 200,
        "inverted": false
      },
      "propsSchema": [
        {
          "key": "radius",
          "type": "number",
          "default": 0.55,
          "desc": "圆柱筒半径"
        },
        {
          "key": "height",
          "type": "number",
          "default": 2,
          "desc": "总高"
        },
        {
          "key": "capacity",
          "type": "number",
          "default": 200,
          "desc": "满刻度 mL"
        },
        {
          "key": "inverted",
          "type": "boolean",
          "default": false,
          "desc": "是否倒置（排水集气刻度方向）"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        2,
        2.5,
        4.2
      ],
      "target": [
        0,
        1.45,
        0
      ],
      "usedInCount": 8,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "graduated-syringe",
      "exportName": "GraduatedSyringe",
      "zhName": "定量注射器（300 mL）",
      "category": "chemistry",
      "categoryZh": "化学器皿与加热",
      "discipline": "chemistry",
      "sourceSymbol": "Li",
      "author": "extracted",
      "description": "含针筒刻度贴图、可变行程推杆与橡胶活塞的大容量测量注射器",
      "defaults": {
        "volume": 120,
        "capacity": 300
      },
      "propsSchema": [
        {
          "key": "volume",
          "type": "number",
          "default": 120,
          "desc": "活塞当前推拉刻度 (mL)"
        },
        {
          "key": "capacity",
          "type": "number",
          "default": 300,
          "desc": "最大容量 (mL)"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        2.4,
        2.4,
        4.3
      ],
      "target": [
        0,
        1.35,
        0
      ],
      "usedInCount": 5,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "liebig-condenser",
      "exportName": "LiebigCondenser",
      "zhName": "直形玻璃冷凝管",
      "category": "chemistry",
      "categoryZh": "化学器皿与加热",
      "discipline": "chemistry",
      "sourceSymbol": "bM",
      "author": "extracted",
      "description": "双层夹套玻璃冷凝管，含进出水支管、磨口接头与内部冷凝液冷却水着色",
      "defaults": {
        "from": [
          -1.1,
          1.25,
          0
        ],
        "to": [
          1.1,
          0.55,
          0
        ],
        "cooling": true
      },
      "propsSchema": [
        {
          "key": "from",
          "type": "vec3",
          "default": [
            -1.1,
            1.25,
            0
          ],
          "desc": "蒸气入口坐标"
        },
        {
          "key": "to",
          "type": "vec3",
          "default": [
            1.1,
            0.55,
            0
          ],
          "desc": "馏分出口坐标"
        },
        {
          "key": "cooling",
          "type": "boolean",
          "default": true,
          "desc": "是否通入冷凝循环水"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        2.4,
        2.4,
        4.3
      ],
      "target": [
        0,
        1.3,
        0
      ],
      "usedInCount": 1,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "thermometer",
      "exportName": "Thermometer",
      "zhName": "玻璃水银温度计",
      "category": "chemistry",
      "categoryZh": "化学器皿与加热",
      "discipline": "chemistry",
      "sourceSymbol": "vM",
      "author": "extracted",
      "description": "用于测定沸点或反应温度的实验室毛细管温度计",
      "defaults": {
        "sensor": 0.5,
        "top": 2.6
      },
      "propsSchema": [
        {
          "key": "sensor",
          "type": "number",
          "default": 0.5,
          "desc": "感温水银球端底端高度"
        },
        {
          "key": "top",
          "type": "number",
          "default": 2.6,
          "desc": "温度计顶端总高"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        1.8,
        2.6,
        4.2
      ],
      "target": [
        0,
        1.55,
        0
      ],
      "usedInCount": 1,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "dropper-pipette",
      "exportName": "DropperPipette",
      "zhName": "胶头滴管",
      "category": "chemistry",
      "categoryZh": "化学器皿与加热",
      "discipline": "chemistry",
      "sourceSymbol": "Pn",
      "author": "extracted",
      "description": "硅胶吸囊配细长玻璃尖嘴的可交互滴定滴管",
      "defaults": {},
      "propsSchema": [
        {
          "key": "onClick",
          "type": "function",
          "default": null,
          "desc": "点击滴加回调"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        1.6,
        2.2,
        3.6
      ],
      "target": [
        0,
        1.15,
        0
      ],
      "usedInCount": 9,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "glass-tube",
      "exportName": "GlassTube",
      "zhName": "弯曲玻璃导气管",
      "category": "chemistry",
      "categoryZh": "化学器皿与加热",
      "discipline": "chemistry",
      "sourceSymbol": "ye",
      "author": "extracted",
      "description": "支持任意 CatmullRom 空间路径的化学弯折导气管",
      "defaults": {
        "points": [
          [
            -0.8,
            0.9,
            0
          ],
          [
            -0.4,
            1.4,
            0
          ],
          [
            0.4,
            1.4,
            0
          ],
          [
            0.8,
            0.4,
            0
          ]
        ],
        "radius": 0.045,
        "color": "#afc9cd"
      },
      "propsSchema": [
        {
          "key": "points",
          "type": "vec3[]",
          "default": [
            [
              -0.8,
              0.9,
              0
            ],
            [
              0.8,
              0.4,
              0
            ]
          ],
          "desc": "样条弯曲路径点"
        },
        {
          "key": "radius",
          "type": "number",
          "default": 0.045,
          "desc": "导管管径"
        },
        {
          "key": "color",
          "type": "string",
          "default": "#afc9cd",
          "desc": "半透玻璃色"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        2,
        2.3,
        4
      ],
      "target": [
        0,
        1.35,
        0
      ],
      "usedInCount": 25,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "glass-siphon-tube",
      "exportName": "GlassSiphonTube",
      "zhName": "玻璃/注水虹吸弯管",
      "category": "chemistry",
      "categoryZh": "化学器皿与加热",
      "discipline": "chemistry",
      "sourceSymbol": "Ac",
      "author": "extracted",
      "description": "支持流体压力演示与玻璃管导流双态切换的透明虹吸管",
      "defaults": {
        "points": [
          [
            -0.7,
            0.5,
            0
          ],
          [
            -0.3,
            1.3,
            0
          ],
          [
            0.3,
            1.3,
            0
          ],
          [
            0.7,
            0.2,
            0
          ]
        ],
        "radius": 0.045,
        "glass": true,
        "water": true
      },
      "propsSchema": [
        {
          "key": "glass",
          "type": "boolean",
          "default": true,
          "desc": "半透玻璃外管质感"
        },
        {
          "key": "water",
          "type": "boolean",
          "default": true,
          "desc": "蓝色充水导通状态"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        2,
        2.2,
        3.9
      ],
      "target": [
        0,
        1.3,
        0
      ],
      "usedInCount": 3,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "rubber-stopper",
      "exportName": "RubberStopper",
      "zhName": "梯形单/双孔橡胶塞",
      "category": "chemistry",
      "categoryZh": "化学器皿与加热",
      "discipline": "chemistry",
      "sourceSymbol": "dt",
      "author": "extracted",
      "description": "可点击插拔的密封梯形黑灰橡胶塞",
      "defaults": {
        "radius": 0.35,
        "height": 0.2
      },
      "propsSchema": [
        {
          "key": "radius",
          "type": "number",
          "default": 0.35,
          "desc": "下底半径"
        },
        {
          "key": "height",
          "type": "number",
          "default": 0.2,
          "desc": "胶塞高度"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        1.6,
        2,
        3.6
      ],
      "target": [
        0,
        0.9,
        0
      ],
      "usedInCount": 23,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "reagent-bottle",
      "exportName": "ReagentBottle",
      "zhName": "磨口试剂瓶",
      "category": "chemistry",
      "categoryZh": "化学器皿与加热",
      "discipline": "chemistry",
      "sourceSymbol": "Mt",
      "author": "extracted",
      "description": "带磨口塞与贴纸标牌的化学标准玻璃试剂瓶",
      "defaults": {
        "text": "HCl",
        "color": "#715b39"
      },
      "propsSchema": [
        {
          "key": "text",
          "type": "string",
          "default": "HCl",
          "desc": "试剂标签名称"
        },
        {
          "key": "color",
          "type": "string",
          "default": "#715b39",
          "desc": "试剂瓶身棕色/无色玻璃色"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        1.8,
        2.2,
        3.8
      ],
      "target": [
        0,
        1.15,
        0
      ],
      "usedInCount": 25,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "chem-stand",
      "exportName": "ChemStand",
      "zhName": "化学铁架台与铁夹",
      "category": "chemistry",
      "categoryZh": "化学器皿与加热",
      "discipline": "chemistry",
      "sourceSymbol": "Ge",
      "author": "extracted",
      "description": "带可上下定高十字铁夹与重型底座的化学铁架台",
      "defaults": {
        "height": 3.2,
        "clampAt": 1.8,
        "arm": 0.8
      },
      "propsSchema": [
        {
          "key": "height",
          "type": "number",
          "default": 3.2,
          "desc": "立柱总高"
        },
        {
          "key": "clampAt",
          "type": "number",
          "default": 1.8,
          "desc": "铁夹夹持高度"
        },
        {
          "key": "arm",
          "type": "number",
          "default": 0.8,
          "desc": "悬臂延伸距离"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        2.6,
        3,
        5
      ],
      "target": [
        0.3,
        1.6,
        0
      ],
      "usedInCount": 30,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "test-tube-clamp",
      "exportName": "TestTubeClamp",
      "zhName": "金属试管夹 / 十字夹",
      "category": "chemistry",
      "categoryZh": "化学器皿与加热",
      "discipline": "chemistry",
      "sourceSymbol": "Dj",
      "author": "extracted",
      "description": "金属实验架紧固夹",
      "defaults": {
        "width": 0.8
      },
      "propsSchema": [
        {
          "key": "width",
          "type": "number",
          "default": 0.8,
          "desc": "夹具延伸宽度"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        1.8,
        2,
        3.6
      ],
      "target": [
        0,
        0.95,
        0
      ],
      "usedInCount": 30,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "wire-gauze-ring",
      "exportName": "WireGauzeRing",
      "zhName": "石棉网与加热金属垫圈",
      "category": "chemistry",
      "categoryZh": "化学器皿与加热",
      "discipline": "chemistry",
      "sourceSymbol": "D5",
      "author": "extracted",
      "description": "使烧瓶/烧杯底部受热均匀的耐热衬垫圈",
      "defaults": {
        "radius": 0.7
      },
      "propsSchema": [
        {
          "key": "radius",
          "type": "number",
          "default": 0.7,
          "desc": "石棉网圆盘半径"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        1.8,
        2.1,
        3.8
      ],
      "target": [
        0,
        0.9,
        0
      ],
      "usedInCount": 2,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "sublimation-dish",
      "exportName": "SublimationDish",
      "zhName": "冰水冷凝皿（蒸发皿盖）",
      "category": "chemistry",
      "categoryZh": "化学器皿与加热",
      "discipline": "chemistry",
      "sourceSymbol": "Uj",
      "author": "extracted",
      "description": "覆于烧杯上方冷却凝华的半球透明玻璃蒸发皿（支持冰块显隐开关）",
      "defaults": {
        "ice": true
      },
      "propsSchema": [
        {
          "key": "ice",
          "type": "boolean",
          "default": true,
          "desc": "皿内是否放置冷敷冰块（点击切换）"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": "ice",
      "camera": [
        1.9,
        2.2,
        3.8
      ],
      "target": [
        0,
        1,
        0
      ],
      "usedInCount": 1,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "electronic-balance",
      "exportName": "ElectronicBalance",
      "zhName": "精密电子天平",
      "category": "chemistry",
      "categoryZh": "化学器皿与加热",
      "discipline": "chemistry",
      "sourceSymbol": "Gj",
      "author": "extracted",
      "description": "带金属秤盘与 LCD 绿屏数显窗的精密实验电子天平（源自 chem-copper-mass）",
      "defaults": {
        "grams": 108.5
      },
      "propsSchema": [
        {
          "key": "grams",
          "type": "number|string",
          "default": 108.5,
          "desc": "液晶读数克数（传字符串可直接显示自定义字符）"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        2.2,
        2.3,
        4
      ],
      "target": [
        0,
        1,
        0
      ],
      "usedInCount": 1,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "liquid-fill",
      "exportName": "LiquidFill",
      "zhName": "动态变化溶液柱",
      "category": "chemistry",
      "categoryZh": "化学器皿与加热",
      "discipline": "chemistry",
      "sourceSymbol": "tt",
      "author": "extracted",
      "description": "可在每帧动画平滑插值液位的容器内流体柱与表面高光膜",
      "defaults": {
        "radius": 0.55,
        "height": 1.4,
        "fill": 0.7,
        "color": "#78b5c5"
      },
      "propsSchema": [
        {
          "key": "radius",
          "type": "number",
          "default": 0.55,
          "desc": "液柱半径"
        },
        {
          "key": "height",
          "type": "number",
          "default": 1.4,
          "desc": "最大高度"
        },
        {
          "key": "fill",
          "type": "number|function",
          "default": 0.7,
          "desc": "充盈比 0~1"
        },
        {
          "key": "color",
          "type": "string",
          "default": "#78b5c5",
          "desc": "液体主色"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        1.9,
        2.2,
        3.8
      ],
      "target": [
        0,
        1.2,
        0
      ],
      "usedInCount": 32,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "solid-heap",
      "exportName": "SolidHeap",
      "zhName": "固体粉末 / 晶体颗粒堆",
      "category": "chemistry",
      "categoryZh": "化学器皿与加热",
      "discipline": "chemistry",
      "sourceSymbol": "Nt",
      "author": "extracted",
      "description": "多面体聚簇形成的化学固体反应物粉末堆积模型",
      "defaults": {
        "radius": 0.45,
        "color": "#69324f",
        "amount": 1
      },
      "propsSchema": [
        {
          "key": "radius",
          "type": "number",
          "default": 0.45,
          "desc": "铺展半径"
        },
        {
          "key": "color",
          "type": "string",
          "default": "#69324f",
          "desc": "粉末颜色"
        },
        {
          "key": "amount",
          "type": "number",
          "default": 1,
          "desc": "堆积余量 0~1"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        1.7,
        2,
        3.6
      ],
      "target": [
        0,
        0.9,
        0
      ],
      "usedInCount": 22,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "solid-reagent-sample",
      "exportName": "SolidReagentSample",
      "zhName": "块状固体药品（锌粒/碳/硫）",
      "category": "chemistry",
      "categoryZh": "化学器皿与加热",
      "discipline": "chemistry",
      "sourceSymbol": "Qc",
      "author": "extracted",
      "description": "金属锌粒、木炭块或黄色硫磺块的结晶多面体样品",
      "defaults": {
        "kind": "zinc",
        "visible": true,
        "scale": 1.4
      },
      "propsSchema": [
        {
          "key": "kind",
          "type": "string",
          "default": "zinc",
          "desc": "'zinc' | 'carbon' | 'sulfur'"
        },
        {
          "key": "visible",
          "type": "boolean",
          "default": true,
          "desc": "显隐"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        1.6,
        2,
        3.6
      ],
      "target": [
        0,
        0.9,
        0
      ],
      "usedInCount": 5,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "particle-cloud",
      "exportName": "ParticleCloud",
      "zhName": "气泡 / 烟雾 / 火星动态粒子",
      "category": "chemistry",
      "categoryZh": "化学器皿与加热",
      "discipline": "chemistry",
      "sourceSymbol": "wt",
      "author": "extracted",
      "description": "基于 InstancedMesh 的轻量高频化学反应粒子喷涌组件",
      "defaults": {
        "count": 36,
        "color": "#9ee5f5",
        "height": 1.6,
        "radius": 0.35,
        "kind": "bubbles"
      },
      "propsSchema": [
        {
          "key": "count",
          "type": "number",
          "default": 36,
          "desc": "粒子数目"
        },
        {
          "key": "color",
          "type": "string",
          "default": "#9ee5f5",
          "desc": "粒子颜色"
        },
        {
          "key": "kind",
          "type": "string",
          "default": "bubbles",
          "desc": "'bubbles' | 'sparks' | 'dust' | 'crystals'"
        }
      ],
      "showBench": true,
      "needsTime": true,
      "interactiveToggle": null,
      "camera": [
        2,
        2.4,
        4
      ],
      "target": [
        0,
        1.35,
        0
      ],
      "usedInCount": 24,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "gas-diffusion-cloud",
      "exportName": "GasDiffusionCloud",
      "zhName": "有色气体扩散粒子云",
      "category": "chemistry",
      "categoryZh": "化学器皿与加热",
      "discipline": "chemistry",
      "sourceSymbol": "Jl",
      "author": "extracted",
      "description": "柔光广告牌粒子渲染的有色气溶胶 / 气体扩散云团",
      "defaults": {
        "amount": 1.5,
        "color": "#a16fbe",
        "height": 1.9,
        "radius": 0.45
      },
      "propsSchema": [
        {
          "key": "amount",
          "type": "number|function",
          "default": 1.5,
          "desc": "气体浓度与散射密度"
        },
        {
          "key": "color",
          "type": "string",
          "default": "#a16fbe",
          "desc": "气体特征色（如碘蒸气紫、NO₂棕红）"
        }
      ],
      "showBench": true,
      "needsTime": true,
      "interactiveToggle": null,
      "camera": [
        2,
        2.4,
        4
      ],
      "target": [
        0,
        1.4,
        0
      ],
      "usedInCount": 3,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "vapor-stream",
      "exportName": "VaporStream",
      "zhName": "蒸馏蒸气定向流动微粒",
      "category": "chemistry",
      "categoryZh": "化学器皿与加热",
      "discipline": "chemistry",
      "sourceSymbol": "su",
      "author": "extracted",
      "description": "表示蒸馏水蒸气或气体顺管路输送的白雾流场颗粒",
      "defaults": {
        "from": [
          -1,
          0.9,
          0
        ],
        "to": [
          1,
          0.9,
          0
        ],
        "active": true,
        "count": 10
      },
      "propsSchema": [
        {
          "key": "from",
          "type": "vec3",
          "default": [
            -1,
            0.9,
            0
          ],
          "desc": "起点"
        },
        {
          "key": "to",
          "type": "vec3",
          "default": [
            1,
            0.9,
            0
          ],
          "desc": "终点"
        },
        {
          "key": "active",
          "type": "boolean",
          "default": true,
          "desc": "是否开启流动"
        }
      ],
      "showBench": true,
      "needsTime": true,
      "interactiveToggle": null,
      "camera": [
        2.1,
        2.4,
        4.1
      ],
      "target": [
        0,
        1.35,
        0
      ],
      "usedInCount": 2,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "lab-bench",
      "exportName": "LabBench",
      "zhName": "标准实验台",
      "category": "common",
      "categoryZh": "实验台、标注与通用原语",
      "discipline": "common",
      "sourceSymbol": "Me",
      "author": "extracted",
      "description": "带包边防水台面与四支撑钢腿的标准科学实验桌",
      "defaults": {
        "width": 5.5,
        "depth": 2.8
      },
      "propsSchema": [
        {
          "key": "width",
          "type": "number",
          "default": 5.5,
          "desc": "桌面宽度"
        },
        {
          "key": "depth",
          "type": "number",
          "default": 2.8,
          "desc": "桌面纵深"
        }
      ],
      "showBench": false,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        4.2,
        3.2,
        6.8
      ],
      "target": [
        0,
        0.1,
        0
      ],
      "usedInCount": 104,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "physics-lab-bench",
      "exportName": "PhysicsLabBench",
      "zhName": "物理实验台容器",
      "category": "common",
      "categoryZh": "实验台、标注与通用原语",
      "discipline": "common",
      "sourceSymbol": "Co",
      "author": "extracted",
      "description": "自带桌面基准偏移坐标系的物理实验室工作台外壳",
      "defaults": {
        "width": 6.4,
        "depth": 3
      },
      "propsSchema": [
        {
          "key": "width",
          "type": "number",
          "default": 6.4,
          "desc": "物理台宽度"
        },
        {
          "key": "depth",
          "type": "number",
          "default": 3,
          "desc": "物理台深度"
        }
      ],
      "showBench": false,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        4.5,
        3.4,
        7.2
      ],
      "target": [
        0,
        0.4,
        0
      ],
      "usedInCount": 10,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "chem-lab-bench",
      "exportName": "ChemLabBench",
      "zhName": "化学长实验台",
      "category": "common",
      "categoryZh": "实验台、标注与通用原语",
      "discipline": "common",
      "sourceSymbol": "Dt",
      "author": "extracted",
      "description": "宽敞的化学多机位玻璃仪器长实验桌",
      "defaults": {
        "width": 7.4,
        "depth": 3.2
      },
      "propsSchema": [
        {
          "key": "width",
          "type": "number",
          "default": 7.4,
          "desc": "长实验台宽度"
        },
        {
          "key": "depth",
          "type": "number",
          "default": 3.2,
          "desc": "长实验台深度"
        }
      ],
      "showBench": false,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        4.8,
        3.5,
        7.6
      ],
      "target": [
        0,
        0.5,
        0
      ],
      "usedInCount": 25,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "bio-specimen-bench",
      "exportName": "BioSpecimenBench",
      "zhName": "生物解剖/标本台",
      "category": "common",
      "categoryZh": "实验台、标注与通用原语",
      "discipline": "common",
      "sourceSymbol": "Vu",
      "author": "extracted",
      "description": "柔光浅色质感解剖与微观标本观察底台",
      "defaults": {
        "width": 5.8,
        "depth": 3
      },
      "propsSchema": [
        {
          "key": "width",
          "type": "number",
          "default": 5.8,
          "desc": "标本台宽度"
        },
        {
          "key": "depth",
          "type": "number",
          "default": 3,
          "desc": "标本台深度"
        }
      ],
      "showBench": false,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        4.2,
        3.2,
        6.8
      ],
      "target": [
        0,
        0.2,
        0
      ],
      "usedInCount": 15,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "bench-pad",
      "exportName": "BenchPad",
      "zhName": "实验防滑/绝缘衬垫",
      "category": "common",
      "categoryZh": "实验台、标注与通用原语",
      "discipline": "common",
      "sourceSymbol": "Vo",
      "author": "extracted",
      "description": "铺于实验桌面放置木块或高压器件的防滑橡胶/木质垫板",
      "defaults": {
        "size": [
          1.8,
          1
        ],
        "dark": true
      },
      "propsSchema": [
        {
          "key": "size",
          "type": "vec2",
          "default": [
            1.8,
            1
          ],
          "desc": "长宽尺寸"
        },
        {
          "key": "dark",
          "type": "boolean",
          "default": true,
          "desc": "深色橡胶纹理"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        2,
        2.2,
        3.8
      ],
      "target": [
        0,
        0.85,
        0
      ],
      "usedInCount": 4,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "porcelain-base",
      "exportName": "PorcelainBase",
      "zhName": "陶瓷槽座/耐高温底托",
      "category": "common",
      "categoryZh": "实验台、标注与通用原语",
      "discipline": "common",
      "sourceSymbol": "Nc",
      "author": "extracted",
      "description": "陶瓷蒸发槽与化学药品托盘",
      "defaults": {
        "size": [
          1.2,
          0.22,
          0.56
        ],
        "color": "#efede0"
      },
      "propsSchema": [
        {
          "key": "size",
          "type": "vec3",
          "default": [
            1.2,
            0.22,
            0.56
          ],
          "desc": "尺寸 [x,y,z]"
        },
        {
          "key": "color",
          "type": "string",
          "default": "#efede0",
          "desc": "陶瓷釉色"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        1.9,
        2.1,
        3.6
      ],
      "target": [
        0,
        0.9,
        0
      ],
      "usedInCount": 5,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "bottle-label",
      "exportName": "BottleLabel",
      "zhName": "试剂标签牌",
      "category": "common",
      "categoryZh": "实验台、标注与通用原语",
      "discipline": "common",
      "sourceSymbol": "zx",
      "author": "extracted",
      "description": "基于 CanvasTexture 的高清晰度玻璃器材平面标签贴片",
      "defaults": {
        "text": "NaOH 溶液",
        "width": 0.9
      },
      "propsSchema": [
        {
          "key": "text",
          "type": "string",
          "default": "NaOH 溶液",
          "desc": "显示文字"
        },
        {
          "key": "width",
          "type": "number",
          "default": 0.9,
          "desc": "标签宽度"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        1.8,
        2,
        3.6
      ],
      "target": [
        0,
        1.05,
        0
      ],
      "usedInCount": 26,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "circuit-label-plate",
      "exportName": "CircuitLabelPlate",
      "zhName": "电路器件铭牌标签",
      "category": "common",
      "categoryZh": "实验台、标注与通用原语",
      "discipline": "common",
      "sourceSymbol": "Cc",
      "author": "extracted",
      "description": "贴于电学仪器前壁或台面的规格参数标签牌",
      "defaults": {
        "text": "R = 10 Ω",
        "width": 1,
        "height": 0.24,
        "color": "#dfdfce"
      },
      "propsSchema": [
        {
          "key": "text",
          "type": "string",
          "default": "R = 10 Ω",
          "desc": "参数铭牌文字"
        },
        {
          "key": "width",
          "type": "number",
          "default": 1,
          "desc": "宽度"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        1.8,
        2,
        3.6
      ],
      "target": [
        0,
        1,
        0
      ],
      "usedInCount": 3,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "instrument-sign-plate",
      "exportName": "InstrumentSignPlate",
      "zhName": "多行精密仪表铭牌",
      "category": "common",
      "categoryZh": "实验台、标注与通用原语",
      "discipline": "common",
      "sourceSymbol": "Ts",
      "author": "extracted",
      "description": "金属边框+等宽字体的多行高压/电磁仪表铭牌",
      "defaults": {
        "size": [
          1.9,
          0.42
        ],
        "lines": [
          "PRECISION INSTRUMENT",
          "CALIBRATED 1.0%"
        ],
        "rotation": [
          -0.7853981633974483,
          0,
          0
        ]
      },
      "propsSchema": [
        {
          "key": "size",
          "type": "vec2",
          "default": [
            1.9,
            0.42
          ],
          "desc": "牌面尺寸"
        },
        {
          "key": "lines",
          "type": "string[]",
          "default": [
            "PRECISION INSTRUMENT",
            "CALIBRATED 1.0%"
          ],
          "desc": "多行说明内容"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        2.2,
        2.2,
        4
      ],
      "target": [
        0,
        1.05,
        0
      ],
      "usedInCount": 9,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "specimen-name-plate",
      "exportName": "SpecimenNamePlate",
      "zhName": "标本说明标牌",
      "category": "common",
      "categoryZh": "实验台、标注与通用原语",
      "discipline": "common",
      "sourceSymbol": "xn",
      "author": "extracted",
      "description": "立于标本台前方用于命名实验对象的浅绿标牌",
      "defaults": {
        "text": "生物显微切面",
        "width": 1.5,
        "height": 0.32,
        "color": "#bfd8ce"
      },
      "propsSchema": [
        {
          "key": "text",
          "type": "string",
          "default": "生物显微切面",
          "desc": "标本名"
        },
        {
          "key": "width",
          "type": "number",
          "default": 1.5,
          "desc": "牌面宽度"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        2,
        2.1,
        3.8
      ],
      "target": [
        0,
        1,
        0
      ],
      "usedInCount": 5,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "label-badge",
      "exportName": "LabelBadge",
      "zhName": "3D 空间浮动标注牌",
      "category": "common",
      "categoryZh": "实验台、标注与通用原语",
      "discipline": "common",
      "sourceSymbol": "y",
      "author": "extracted",
      "description": "跟随三维锚点随场景投影移动的胶囊型半透明悬浮提示文字",
      "defaults": {
        "children": "3D 空间标注示例",
        "tone": "neutral"
      },
      "propsSchema": [
        {
          "key": "children",
          "type": "string",
          "default": "3D 空间标注示例",
          "desc": "标注文本内容"
        },
        {
          "key": "tone",
          "type": "string",
          "default": "neutral",
          "desc": "'neutral' | 'positive' | 'warn'"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        1.8,
        2.2,
        3.8
      ],
      "target": [
        0,
        1.15,
        0
      ],
      "usedInCount": 139,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "action-button",
      "exportName": "ActionButton",
      "zhName": "3D 场景内交互按钮",
      "category": "common",
      "categoryZh": "实验台、标注与通用原语",
      "discipline": "common",
      "sourceSymbol": "U",
      "author": "extracted",
      "description": "直接锚定于 3D 仪器旁的可点击 DOM 叠加按钮",
      "defaults": {
        "label": "点击交互动作"
      },
      "propsSchema": [
        {
          "key": "label",
          "type": "string",
          "default": "点击交互动作",
          "desc": "按钮文字"
        },
        {
          "key": "onClick",
          "type": "function",
          "default": null,
          "desc": "触发事件"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        1.8,
        2.1,
        3.8
      ],
      "target": [
        0,
        1.05,
        0
      ],
      "usedInCount": 102,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "draggable-handle",
      "exportName": "DraggableHandle",
      "zhName": "3D 轴向可拖拽交互手柄",
      "category": "common",
      "categoryZh": "实验台、标注与通用原语",
      "discipline": "common",
      "sourceSymbol": "$r",
      "author": "extracted",
      "description": "支持按 X/Y 轴在三维视口内指针捕获拖动的绿色脉冲光环手柄",
      "defaults": {
        "label": "左右拖动手柄",
        "value": 0,
        "min": -10,
        "max": 10,
        "step": 1,
        "axis": "x"
      },
      "propsSchema": [
        {
          "key": "label",
          "type": "string",
          "default": "左右拖动手柄",
          "desc": "悬浮提示"
        },
        {
          "key": "value",
          "type": "number",
          "default": 0,
          "desc": "当前受控值"
        },
        {
          "key": "min",
          "type": "number",
          "default": -10,
          "desc": "下限"
        },
        {
          "key": "max",
          "type": "number",
          "default": 10,
          "desc": "上限"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        1.9,
        2.2,
        3.8
      ],
      "target": [
        0,
        1.05,
        0
      ],
      "usedInCount": 10,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "overlay-plot",
      "exportName": "OverlayPlot",
      "zhName": "HUD 实时二维数据曲线窗",
      "category": "common",
      "categoryZh": "实验台、标注与通用原语",
      "discipline": "common",
      "sourceSymbol": "Po",
      "author": "extracted",
      "description": "固定在 3D 视口右上角可折叠的 SVG 实时数据散点与折线面板",
      "defaults": {
        "title": "U - I 伏安特性",
        "axes": [
          "U / V",
          "I / A"
        ],
        "range": [
          0,
          6,
          0,
          0.6
        ],
        "traces": [
          {
            "label": "实测曲线",
            "color": "#7fd1ff",
            "points": [
              [
                0,
                0
              ],
              [
                1.5,
                0.15
              ],
              [
                3,
                0.3
              ],
              [
                4.5,
                0.45
              ],
              [
                6,
                0.6
              ]
            ]
          }
        ]
      },
      "propsSchema": [
        {
          "key": "title",
          "type": "string",
          "default": "U - I 伏安特性",
          "desc": "图表标题"
        },
        {
          "key": "axes",
          "type": "string[]",
          "default": [
            "U / V",
            "I / A"
          ],
          "desc": "[横轴名称, 纵轴名称]"
        },
        {
          "key": "range",
          "type": "number[]",
          "default": [
            0,
            6,
            0,
            0.6
          ],
          "desc": "[xmin, xmax, ymin, ymax]"
        },
        {
          "key": "traces",
          "type": "object[]",
          "default": [],
          "desc": "SVG 曲线/散点序列"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        2.2,
        2.4,
        4.2
      ],
      "target": [
        0,
        1,
        0
      ],
      "usedInCount": 10,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "arrow-vector",
      "exportName": "ArrowVector",
      "zhName": "3D 空间矢量箭头",
      "category": "common",
      "categoryZh": "实验台、标注与通用原语",
      "discipline": "common",
      "sourceSymbol": "vn",
      "author": "extracted",
      "description": "由圆柱杆与圆锥箭镞组成的立体力学受力 / 气流 / 磁场矢量箭头",
      "defaults": {
        "from": [
          -0.7,
          0.45,
          0
        ],
        "to": [
          0.8,
          0.45,
          0
        ],
        "color": "#f4bf6e"
      },
      "propsSchema": [
        {
          "key": "from",
          "type": "vec3",
          "default": [
            -0.7,
            0.45,
            0
          ],
          "desc": "起点"
        },
        {
          "key": "to",
          "type": "vec3",
          "default": [
            0.8,
            0.45,
            0
          ],
          "desc": "箭头指向终点"
        },
        {
          "key": "color",
          "type": "string",
          "default": "#f4bf6e",
          "desc": "颜色"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        2,
        2.2,
        3.9
      ],
      "target": [
        0,
        1.15,
        0
      ],
      "usedInCount": 9,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "line-arrow-2d",
      "exportName": "LineArrow2D",
      "zhName": "细线几何/光线指示箭头",
      "category": "common",
      "categoryZh": "实验台、标注与通用原语",
      "discipline": "common",
      "sourceSymbol": "de",
      "author": "extracted",
      "description": "用于光学光线反射、折射路径标示的纤细箭头组件",
      "defaults": {
        "from": [
          -0.8,
          0.5,
          0
        ],
        "to": [
          0.8,
          0.5,
          0
        ],
        "color": "#e6b965"
      },
      "propsSchema": [
        {
          "key": "from",
          "type": "vec3",
          "default": [
            -0.8,
            0.5,
            0
          ],
          "desc": "起点"
        },
        {
          "key": "to",
          "type": "vec3",
          "default": [
            0.8,
            0.5,
            0
          ],
          "desc": "终点"
        },
        {
          "key": "color",
          "type": "string",
          "default": "#e6b965",
          "desc": "线条色"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        2,
        2.2,
        3.8
      ],
      "target": [
        0,
        1.15,
        0
      ],
      "usedInCount": 41,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "metal-block",
      "exportName": "MetalBlock",
      "zhName": "倒角金属块原语",
      "category": "common",
      "categoryZh": "实验台、标注与通用原语",
      "discipline": "common",
      "sourceSymbol": "R",
      "author": "extracted",
      "description": "圆角 PBR 金属材质通用器材机壳/物块原语",
      "defaults": {
        "size": [
          0.9,
          0.55,
          0.65
        ],
        "color": "#65717c"
      },
      "propsSchema": [
        {
          "key": "size",
          "type": "vec3",
          "default": [
            0.9,
            0.55,
            0.65
          ],
          "desc": "长宽高"
        },
        {
          "key": "color",
          "type": "string",
          "default": "#65717c",
          "desc": "表面颜色"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        1.8,
        2.1,
        3.8
      ],
      "target": [
        0,
        1,
        0
      ],
      "usedInCount": 106,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "box-block",
      "exportName": "BoxBlock",
      "zhName": "方柱 / 木块原语",
      "category": "common",
      "categoryZh": "实验台、标注与通用原语",
      "discipline": "common",
      "sourceSymbol": "Ve",
      "author": "extracted",
      "description": "支持阴影投射与接收的直角标准立方体原语",
      "defaults": {
        "size": [
          0.8,
          0.5,
          0.6
        ],
        "color": "#9c7b56"
      },
      "propsSchema": [
        {
          "key": "size",
          "type": "vec3",
          "default": [
            0.8,
            0.5,
            0.6
          ],
          "desc": "长宽高"
        },
        {
          "key": "color",
          "type": "string",
          "default": "#9c7b56",
          "desc": "表面颜色"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        1.8,
        2.1,
        3.8
      ],
      "target": [
        0,
        1,
        0
      ],
      "usedInCount": 27,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "machined-block",
      "exportName": "MachinedBlock",
      "zhName": "精密机械加工金属块",
      "category": "common",
      "categoryZh": "实验台、标注与通用原语",
      "discipline": "common",
      "sourceSymbol": "J",
      "author": "extracted",
      "description": "用于高中精密仪表外壳的带倒角微磨砂金属长方体",
      "defaults": {
        "size": [
          0.95,
          0.4,
          0.7
        ],
        "color": "#6e7e86",
        "metal": 0.72,
        "rough": 0.29
      },
      "propsSchema": [
        {
          "key": "size",
          "type": "vec3",
          "default": [
            0.95,
            0.4,
            0.7
          ],
          "desc": "尺寸"
        },
        {
          "key": "color",
          "type": "string",
          "default": "#6e7e86",
          "desc": "颜色"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        1.8,
        2.1,
        3.8
      ],
      "target": [
        0,
        1,
        0
      ],
      "usedInCount": 10,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "cylinder-rod",
      "exportName": "CylinderRod",
      "zhName": "两点间金属连接杆",
      "category": "common",
      "categoryZh": "实验台、标注与通用原语",
      "discipline": "common",
      "sourceSymbol": "k",
      "author": "extracted",
      "description": "自动求解两点间长度与空间四元数朝向的万能圆柱金属杆原语",
      "defaults": {
        "from": [
          -0.7,
          0.25,
          0
        ],
        "to": [
          0.7,
          0.75,
          0
        ],
        "radius": 0.04,
        "color": "#b2b7c1"
      },
      "propsSchema": [
        {
          "key": "from",
          "type": "vec3",
          "default": [
            -0.7,
            0.25,
            0
          ],
          "desc": "起点"
        },
        {
          "key": "to",
          "type": "vec3",
          "default": [
            0.7,
            0.75,
            0
          ],
          "desc": "终点"
        },
        {
          "key": "radius",
          "type": "number",
          "default": 0.04,
          "desc": "半径"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        2,
        2.2,
        3.9
      ],
      "target": [
        0,
        1.15,
        0
      ],
      "usedInCount": 110,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "metal-cylinder",
      "exportName": "MetalCylinder",
      "zhName": "精密金属圆柱轴",
      "category": "common",
      "categoryZh": "实验台、标注与通用原语",
      "discipline": "common",
      "sourceSymbol": "kt",
      "author": "extracted",
      "description": "高中设备用圆柱形金属机械构件",
      "defaults": {
        "radius": 0.2,
        "length": 0.9,
        "color": "#909ea4"
      },
      "propsSchema": [
        {
          "key": "radius",
          "type": "number",
          "default": 0.2,
          "desc": "半径"
        },
        {
          "key": "length",
          "type": "number",
          "default": 0.9,
          "desc": "轴长"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        1.8,
        2.2,
        3.8
      ],
      "target": [
        0,
        1.1,
        0
      ],
      "usedInCount": 9,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "metal-sphere",
      "exportName": "MetalSphere",
      "zhName": "实验金属小球",
      "category": "common",
      "categoryZh": "实验台、标注与通用原语",
      "discipline": "common",
      "sourceSymbol": "$d",
      "author": "extracted",
      "description": "用于平抛、碰撞、自由落体或摆球测试的高反光钢球原语",
      "defaults": {
        "color": "#b7c4cc",
        "r": 0.22,
        "metalness": 0.87
      },
      "propsSchema": [
        {
          "key": "r",
          "type": "number",
          "default": 0.22,
          "desc": "球体半径"
        },
        {
          "key": "color",
          "type": "string",
          "default": "#b7c4cc",
          "desc": "金属颜色"
        },
        {
          "key": "metalness",
          "type": "number",
          "default": 0.87,
          "desc": "金属度"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        1.6,
        2,
        3.6
      ],
      "target": [
        0,
        1,
        0
      ],
      "usedInCount": 2,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "polyline-3d",
      "exportName": "Polyline3D",
      "zhName": "3D 空间折线 / 悬绳",
      "category": "common",
      "categoryZh": "实验台、标注与通用原语",
      "discipline": "common",
      "sourceSymbol": "q",
      "author": "extracted",
      "description": "用于光线路径、绳索、磁感线与参考虚线的三维折线组件",
      "defaults": {
        "points": [
          [
            -0.8,
            0.2,
            0.2
          ],
          [
            -0.2,
            0.65,
            -0.15
          ],
          [
            0.4,
            0.35,
            0.15
          ],
          [
            0.85,
            0.75,
            0
          ]
        ],
        "color": "#ffcf65",
        "lineWidth": 2.5
      },
      "propsSchema": [
        {
          "key": "points",
          "type": "vec3[]",
          "default": [
            [
              -0.8,
              0.2,
              0
            ],
            [
              0.85,
              0.75,
              0
            ]
          ],
          "desc": "折线顶点序列"
        },
        {
          "key": "color",
          "type": "string",
          "default": "#ffcf65",
          "desc": "线条颜色"
        },
        {
          "key": "lineWidth",
          "type": "number",
          "default": 2.5,
          "desc": "线宽"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        2,
        2.2,
        3.8
      ],
      "target": [
        0,
        1.15,
        0
      ],
      "usedInCount": 81,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "electric-heater",
      "exportName": "ElectricHeater",
      "zhName": "家庭大功率电热器",
      "category": "electricity",
      "categoryZh": "电学与磁学",
      "discipline": "physics",
      "sourceSymbol": "V9",
      "author": "extracted",
      "description": "带三根石英加热丝与保护网框的家庭大功率电暖器负载模型（源自 household-current）",
      "defaults": {
        "powered": true
      },
      "propsSchema": [
        {
          "key": "powered",
          "type": "boolean",
          "default": true,
          "desc": "通电发红热状态"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": "powered",
      "camera": [
        2.1,
        2.2,
        3.9
      ],
      "target": [
        0,
        0.95,
        0
      ],
      "usedInCount": 1,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "electric-kettle",
      "exportName": "ElectricKettle",
      "zhName": "家用不锈钢电水壶",
      "category": "electricity",
      "categoryZh": "电学与磁学",
      "discipline": "physics",
      "sourceSymbol": "V9",
      "author": "extracted",
      "description": "带底座、壶嘴、手柄与顶盖的家用电水壶电路负载模块（源自 household-current）",
      "defaults": {
        "powered": true
      },
      "propsSchema": [
        {
          "key": "powered",
          "type": "boolean",
          "default": true,
          "desc": "通电烧水指示灯状态"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": "powered",
      "camera": [
        2.1,
        2.2,
        3.9
      ],
      "target": [
        0,
        1,
        0
      ],
      "usedInCount": 1,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "desk-lamp",
      "exportName": "DeskLamp",
      "zhName": "家用照明台灯",
      "category": "electricity",
      "categoryZh": "电学与磁学",
      "discipline": "physics",
      "sourceSymbol": "V9",
      "author": "extracted",
      "description": "含灯罩、球形泡壳与发光灯丝的家用台灯负载组件（源自 household-current）",
      "defaults": {
        "powered": true
      },
      "propsSchema": [
        {
          "key": "powered",
          "type": "boolean",
          "default": true,
          "desc": "开灯发光状态"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": "powered",
      "camera": [
        2,
        2.2,
        3.8
      ],
      "target": [
        0,
        1,
        0
      ],
      "usedInCount": 1,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "electric-fan",
      "exportName": "ElectricFan",
      "zhName": "家用电风扇负载",
      "category": "electricity",
      "categoryZh": "电学与磁学",
      "discipline": "physics",
      "sourceSymbol": "V9",
      "author": "extracted",
      "description": "带网罩支架与底座的家庭电路电动机风扇负载（源自 household-current）",
      "defaults": {
        "powered": true
      },
      "propsSchema": [
        {
          "key": "powered",
          "type": "boolean",
          "default": true,
          "desc": "运转供电状态"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": "powered",
      "camera": [
        2.1,
        2.2,
        3.9
      ],
      "target": [
        0,
        1,
        0
      ],
      "usedInCount": 1,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "wall-socket-unit",
      "exportName": "WallSocketUnit",
      "zhName": "墙面插座接线端子",
      "category": "electricity",
      "categoryZh": "电学与磁学",
      "discipline": "physics",
      "sourceSymbol": "Tn",
      "author": "extracted",
      "description": "带绝缘导线线槽与黄铜旋钮端子的家庭墙面插座节点",
      "defaults": {},
      "propsSchema": [
        {
          "key": "at",
          "type": "vec3",
          "default": [
            0,
            0,
            0
          ],
          "desc": "位置偏移"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        1.8,
        2,
        3.6
      ],
      "target": [
        0,
        0.9,
        0
      ],
      "usedInCount": 1,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "maxwell-flywheel",
      "exportName": "MaxwellFlywheel",
      "zhName": "滚摆金属飞轮转子",
      "category": "mechanics",
      "categoryZh": "力学与测量",
      "discipline": "physics",
      "sourceSymbol": "f9",
      "author": "extracted",
      "description": "含黄铜飞轮盘、轮缘金属圈、三根辐条与贯穿钢轴的滚摆旋转体组件",
      "defaults": {
        "radius": 0.36,
        "axle": 0.032
      },
      "propsSchema": [
        {
          "key": "radius",
          "type": "number",
          "default": 0.36,
          "desc": "铜轮半径"
        },
        {
          "key": "axle",
          "type": "number",
          "default": 0.032,
          "desc": "中心钢轴半径"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        1.8,
        2.2,
        3.8
      ],
      "target": [
        0,
        1.2,
        0
      ],
      "usedInCount": 1,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "projectile-launcher",
      "exportName": "ProjectileLauncher",
      "zhName": "平抛与自由落体电磁释放架",
      "category": "mechanics",
      "categoryZh": "力学与测量",
      "discipline": "physics",
      "sourceSymbol": "vb",
      "author": "extracted",
      "description": "带重型立柱、横梁及并排平抛枪管与自由落体电磁释放头的物理支架（已归心）",
      "defaults": {
        "height": 1.5,
        "ready": true
      },
      "propsSchema": [
        {
          "key": "height",
          "type": "number",
          "default": 1.5,
          "desc": "水平弹出管口离台面高度"
        },
        {
          "key": "ready",
          "type": "boolean",
          "default": true,
          "desc": "是否处于撞针待击发状态"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        2.4,
        2.7,
        4.6
      ],
      "target": [
        0,
        1.45,
        0
      ],
      "usedInCount": 1,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "galileo-ramp",
      "exportName": "GalileoRamp",
      "zhName": "伽利略光滑曲面斜面滑道",
      "category": "mechanics",
      "categoryZh": "力学与测量",
      "discipline": "physics",
      "sourceSymbol": "p9",
      "author": "extracted",
      "description": "V 形圆弧对接双斜面的金属曲面重力滚球轨道",
      "defaults": {
        "width": 0.3,
        "thickness": 0.025
      },
      "propsSchema": [
        {
          "key": "width",
          "type": "number",
          "default": 0.3,
          "desc": "滑槽宽度"
        },
        {
          "key": "thickness",
          "type": "number",
          "default": 0.025,
          "desc": "轨壁厚度"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        2.4,
        2.3,
        4.2
      ],
      "target": [
        0,
        1.1,
        0
      ],
      "usedInCount": 1,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "one-way-check-valve",
      "exportName": "OneWayCheckValve",
      "zhName": "抽水机铜制单向活门阀门",
      "category": "mechanics",
      "categoryZh": "力学与测量",
      "discipline": "physics",
      "sourceSymbol": "Af",
      "author": "extracted",
      "description": "由黄铜阀座圈与铰接开关阀瓣组成的往复抽水机单向阀芯",
      "defaults": {
        "radius": 0.55,
        "flap": 0.35
      },
      "propsSchema": [
        {
          "key": "radius",
          "type": "number",
          "default": 0.55,
          "desc": "阀体套环半径"
        },
        {
          "key": "flap",
          "type": "number",
          "default": 0.35,
          "desc": "活门片向上冲开高度"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        1.8,
        2.1,
        3.8
      ],
      "target": [
        0,
        1,
        0
      ],
      "usedInCount": 1,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "pulley-sheave-pair",
      "exportName": "PulleySheavePair",
      "zhName": "双框滚轮定/动滑轮",
      "category": "mechanics",
      "categoryZh": "力学与测量",
      "discipline": "physics",
      "sourceSymbol": "jf",
      "author": "extracted",
      "description": "带径向轮辐、保护框双吊杆与金属轴承轴的高细节定/动滑轮",
      "defaults": {
        "angle": 0.4,
        "moving": false
      },
      "propsSchema": [
        {
          "key": "angle",
          "type": "number",
          "default": 0.4,
          "desc": "滑轮旋转角"
        },
        {
          "key": "moving",
          "type": "boolean",
          "default": false,
          "desc": "true 为下垂动滑轮 / false 为上挂定滑轮"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        1.8,
        2.2,
        3.8
      ],
      "target": [
        0,
        1.25,
        0
      ],
      "usedInCount": 1,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "pulley-yoke-frame",
      "exportName": "PulleyYokeFrame",
      "zhName": "滑轮组 U 形穿线挂架",
      "category": "mechanics",
      "categoryZh": "力学与测量",
      "discipline": "physics",
      "sourceSymbol": "Mf",
      "author": "extracted",
      "description": "滑轮组上下连接双吊杆与挂轴的 U 形金属挂架",
      "defaults": {
        "up": true
      },
      "propsSchema": [
        {
          "key": "up",
          "type": "boolean",
          "default": true,
          "desc": "挂环朝上/朝下方向"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        1.6,
        2,
        3.6
      ],
      "target": [
        0,
        1,
        0
      ],
      "usedInCount": 1,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "perforated-pressure-column",
      "exportName": "PerforatedPressureColumn",
      "zhName": "侧壁三孔液体压强实验圆筒",
      "category": "mechanics",
      "categoryZh": "力学与测量",
      "discipline": "physics",
      "sourceSymbol": "D9",
      "author": "extracted",
      "description": "在垂直透明壁板不同深度钻出微孔的帕斯卡液柱侧压射流圆筒挡板（已归心）",
      "defaults": {
        "holes": [
          1.1,
          2.4,
          3.8
        ]
      },
      "propsSchema": [
        {
          "key": "holes",
          "type": "number[]",
          "default": [
            1.1,
            2.4,
            3.8
          ],
          "desc": "不同深度出水微孔高度配列"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        3.2,
        3.2,
        5.8
      ],
      "target": [
        0,
        2.2,
        0
      ],
      "usedInCount": 1,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "deformable-pressure-sponge",
      "exportName": "DeformablePressureSponge",
      "zhName": "压强形变模拟海绵台",
      "category": "mechanics",
      "categoryZh": "力学与测量",
      "discipline": "physics",
      "sourceSymbol": "Jw",
      "author": "extracted",
      "description": "随压块重量和受力面积实时生成真实网格凹陷坑的抗压海绵测试床",
      "defaults": {
        "depth": 0.25,
        "footprint": [
          1.2,
          0.8
        ]
      },
      "propsSchema": [
        {
          "key": "depth",
          "type": "number",
          "default": 0.25,
          "desc": "下陷深度"
        },
        {
          "key": "footprint",
          "type": "vec2",
          "default": [
            1.2,
            0.8
          ],
          "desc": "压块接触面积 [x,z]"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        3,
        2.9,
        5.2
      ],
      "target": [
        0,
        1,
        0
      ],
      "usedInCount": 1,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "u-tube-pressure-probe",
      "exportName": "UTubePressureProbe",
      "zhName": "液体压强金属膜盒探头",
      "category": "mechanics",
      "categoryZh": "力学与测量",
      "discipline": "physics",
      "sourceSymbol": "Ac",
      "author": "extracted",
      "description": "含黄铜膜盒探头、密封橡皮膜与导压透明胶管的微小压强计探头组件（源自 pressure）",
      "defaults": {
        "orientation": 0
      },
      "propsSchema": [
        {
          "key": "orientation",
          "type": "number",
          "default": 0,
          "desc": "橡皮膜探头朝向角（度）"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        2,
        2.2,
        3.9
      ],
      "target": [
        0,
        1.2,
        0
      ],
      "usedInCount": 1,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "overflow-cup",
      "exportName": "OverflowCup",
      "zhName": "阿基米德玻璃溢水杯",
      "category": "mechanics",
      "categoryZh": "力学与测量",
      "discipline": "physics",
      "sourceSymbol": "jn",
      "author": "extracted",
      "description": "侧壁带金属出水套环与倾斜玻璃溢水导管的阿基米德浮力排水杯（源自 buoyancy）",
      "defaults": {
        "level": 1.4,
        "width": 1.5,
        "height": 1.9
      },
      "propsSchema": [
        {
          "key": "level",
          "type": "number",
          "default": 1.4,
          "desc": "溢流口水面高度"
        },
        {
          "key": "width",
          "type": "number",
          "default": 1.5,
          "desc": "方杯宽度"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        2.6,
        2.5,
        4.6
      ],
      "target": [
        0.3,
        1.3,
        0
      ],
      "usedInCount": 1,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "laser-source-box",
      "exportName": "LaserSourceBox",
      "zhName": "光学单色激光准直光源",
      "category": "optics",
      "categoryZh": "光学仪器",
      "discipline": "physics",
      "sourceSymbol": "R",
      "author": "extracted",
      "description": "金属底座立柱与带出光准直狭缝端口的可调色实验室光源盒（源自 prism）",
      "defaults": {
        "color": "#ff554b"
      },
      "propsSchema": [
        {
          "key": "color",
          "type": "string",
          "default": "#ff554b",
          "desc": "射出激光光束波长色"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        1.9,
        2.2,
        3.8
      ],
      "target": [
        0,
        1.25,
        0
      ],
      "usedInCount": 1,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "optical-screen",
      "exportName": "OpticalScreen",
      "zhName": "光学白毛玻璃接收光屏",
      "category": "optics",
      "categoryZh": "光学仪器",
      "discipline": "physics",
      "sourceSymbol": "R",
      "author": "extracted",
      "description": "金属槽底座与白雾光屏面构成的成像与色散接收光屏组件",
      "defaults": {},
      "propsSchema": [
        {
          "key": "at",
          "type": "vec3",
          "default": [
            0,
            0,
            0
          ],
          "desc": "位置"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        2.5,
        2.7,
        4.8
      ],
      "target": [
        0,
        1.5,
        0
      ],
      "usedInCount": 2,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "double-slit-screen",
      "exportName": "DoubleSlitScreen",
      "zhName": "双缝干涉狭缝光阑",
      "category": "optics",
      "categoryZh": "光学仪器",
      "discipline": "physics",
      "sourceSymbol": "_b",
      "author": "extracted",
      "description": "精密金属框架双狭缝光阑与参数铭牌（已归心）",
      "defaults": {
        "separation": 0.2
      },
      "propsSchema": [
        {
          "key": "separation",
          "type": "number",
          "default": 0.2,
          "desc": "双缝间距 (mm)"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        2.2,
        2.3,
        4
      ],
      "target": [
        0,
        1.25,
        0
      ],
      "usedInCount": 1,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "interference-fringe-plate",
      "exportName": "InterferenceFringePlate",
      "zhName": "双缝干涉明暗条纹光屏",
      "category": "optics",
      "categoryZh": "光学仪器",
      "discipline": "physics",
      "sourceSymbol": "Ob",
      "author": "extracted",
      "description": "基于双缝波动方程实算生成亮暗相间单色干涉图样的毛玻璃屏（含支架）",
      "defaults": {
        "spacing": 0.25,
        "color": 1
      },
      "propsSchema": [
        {
          "key": "spacing",
          "type": "number",
          "default": 0.25,
          "desc": "明暗条纹间距密度"
        },
        {
          "key": "color",
          "type": "number",
          "default": 1,
          "desc": "颜色索引 0红 / 1绿 / 2紫蓝"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        2.1,
        2.2,
        3.8
      ],
      "target": [
        0,
        1.1,
        0
      ],
      "usedInCount": 1,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "optical-slide-holder",
      "exportName": "OpticalSlideHolder",
      "zhName": "光具座滚花滑块底座",
      "category": "optics",
      "categoryZh": "光学仪器",
      "discipline": "physics",
      "sourceSymbol": "k1",
      "author": "extracted",
      "description": "带滚花微调旋钮与双导轨卡扣的精密光学滑座立柱",
      "defaults": {},
      "propsSchema": [
        {
          "key": "at",
          "type": "vec3",
          "default": [
            0,
            0,
            0
          ],
          "desc": "位置"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        1.9,
        2.2,
        3.8
      ],
      "target": [
        0,
        1.1,
        0
      ],
      "usedInCount": 1,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "drainage-gas-collector",
      "exportName": "DrainageGasCollector",
      "zhName": "排水集气装置",
      "category": "chemistry",
      "categoryZh": "化学器皿与加热",
      "discipline": "chemistry",
      "sourceSymbol": "Wj",
      "author": "extracted",
      "description": "集成透明水槽、铁架台铁夹、倒置刻度集气量筒与连续逸出气泡的排水集气组合（源自 chem-hydrogen-water）",
      "defaults": {
        "volume": 90,
        "active": true
      },
      "propsSchema": [
        {
          "key": "volume",
          "type": "number|function",
          "default": 90,
          "desc": "收集气体体积 (0~200 mL)"
        },
        {
          "key": "active",
          "type": "boolean|function",
          "default": true,
          "desc": "是否连续释放集气气泡"
        }
      ],
      "showBench": true,
      "needsTime": true,
      "interactiveToggle": null,
      "camera": [
        3.2,
        3.4,
        5.8
      ],
      "target": [
        0,
        1.85,
        0
      ],
      "usedInCount": 1,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "soap-foam-column",
      "exportName": "SoapFoamColumn",
      "zhName": "软硬水鉴别皂液泡沫簇",
      "category": "chemistry",
      "categoryZh": "化学器皿与加热",
      "discipline": "chemistry",
      "sourceSymbol": "SM",
      "author": "extracted",
      "description": "60 颗半透乳白肥皂气泡叠加而成的试管泡沫柱（源自 chem-water-hardness）",
      "defaults": {
        "amount": 1
      },
      "propsSchema": [
        {
          "key": "amount",
          "type": "number",
          "default": 1,
          "desc": "泡沫层厚比例 0~1"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        1.6,
        2,
        3.6
      ],
      "target": [
        0,
        1.05,
        0
      ],
      "usedInCount": 1,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "molecule-ball-cluster",
      "exportName": "MoleculeBallCluster",
      "zhName": "化学球棍分子原子簇",
      "category": "chemistry",
      "categoryZh": "化学器皿与加热",
      "discipline": "chemistry",
      "sourceSymbol": "$j",
      "author": "extracted",
      "description": "按 CPK 色标编码自动排列成三维分子球簇的可配比分子模型",
      "defaults": {
        "atoms": {
          "H": 2,
          "O": 1
        },
        "scale": 1.8
      },
      "propsSchema": [
        {
          "key": "atoms",
          "type": "object",
          "default": {
            "H": 2,
            "O": 1
          },
          "desc": "原子配比映射（支持 H/C/O/Fe/Na/Cl/Zn）"
        },
        {
          "key": "scale",
          "type": "number",
          "default": 1.8,
          "desc": "整体比例"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        1.7,
        2.1,
        3.6
      ],
      "target": [
        0,
        1.05,
        0
      ],
      "usedInCount": 1,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "plant-cell-model",
      "exportName": "PlantCellModel",
      "zhName": "植物细胞三维剖面模型",
      "category": "biology",
      "categoryZh": "生物解剖与显微模型",
      "discipline": "biology",
      "sourceSymbol": "_p",
      "author": "extracted",
      "description": "含细胞壁、细胞膜、中央大液泡、叶绿体与基粒、线粒体及细胞核的三维解剖模型",
      "defaults": {
        "spread": 45,
        "part": 0
      },
      "propsSchema": [
        {
          "key": "spread",
          "type": "number",
          "default": 45,
          "desc": "细胞器展开量 (0~100)"
        },
        {
          "key": "part",
          "type": "number",
          "default": 0,
          "desc": "观察结构高亮序号 0=全部"
        }
      ],
      "showBench": false,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        2.8,
        4.1,
        10.2
      ],
      "target": [
        0.3,
        2.45,
        0
      ],
      "usedInCount": 1,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "animal-cell-model",
      "exportName": "AnimalCellModel",
      "zhName": "动物细胞三维剖面模型",
      "category": "biology",
      "categoryZh": "生物解剖与显微模型",
      "discipline": "biology",
      "sourceSymbol": "_p",
      "author": "extracted",
      "description": "含细胞膜、线粒体双膜嵴、细胞核核仁与内质网核糖体系统的高精动物细胞模型",
      "defaults": {
        "spread": 45,
        "part": 0
      },
      "propsSchema": [
        {
          "key": "spread",
          "type": "number",
          "default": 45,
          "desc": "细胞器展开量 (0~100)"
        },
        {
          "key": "part",
          "type": "number",
          "default": 0,
          "desc": "聚焦结构索引 0~5"
        }
      ],
      "showBench": false,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        2.8,
        4.1,
        10.2
      ],
      "target": [
        0.3,
        2.45,
        0
      ],
      "usedInCount": 1,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "mitosis-chromosome-stage",
      "exportName": "MitosisChromosomeStage",
      "zhName": "有丝分裂染色体动态阶段模型",
      "category": "biology",
      "categoryZh": "生物解剖与显微模型",
      "discipline": "biology",
      "sourceSymbol": "x5",
      "author": "extracted",
      "description": "包含中心体星射线、纺锤丝、赤道板排列及着丝粒分裂的有丝分裂立体染色体模型",
      "defaults": {
        "stage": 1
      },
      "propsSchema": [
        {
          "key": "stage",
          "type": "number",
          "default": 1,
          "desc": "分裂时期 0间期 1前期 2中期 3后末期"
        }
      ],
      "showBench": false,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        2.8,
        4.1,
        10.2
      ],
      "target": [
        0.3,
        2.45,
        0
      ],
      "usedInCount": 1,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "meiosis-chromosome-stage",
      "exportName": "MeiosisChromosomeStage",
      "zhName": "减数分裂四分体染色体模型",
      "category": "biology",
      "categoryZh": "生物解剖与显微模型",
      "discipline": "biology",
      "sourceSymbol": "x5",
      "author": "extracted",
      "description": "展现同源染色体联会四分体与两次分裂细胞演化过程的立体显微模型",
      "defaults": {
        "stage": 1
      },
      "propsSchema": [
        {
          "key": "stage",
          "type": "number",
          "default": 1,
          "desc": "减数分裂阶段 0~4（单细胞至四分体分离成四子细胞）"
        }
      ],
      "showBench": false,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        2.8,
        4.1,
        10.2
      ],
      "target": [
        0.3,
        2.45,
        0
      ],
      "usedInCount": 1,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "stained-leaf-specimen",
      "exportName": "StainedLeafSpecimen",
      "zhName": "光合作用淀粉碘染叶片样本",
      "category": "biology",
      "categoryZh": "生物解剖与显微模型",
      "discipline": "biology",
      "sourceSymbol": "zc",
      "author": "extracted",
      "description": "支持未遮光碘液变蓝 vs 遮光区黄褐色对照的三维立体叶片样本",
      "defaults": {
        "color": "#4c8b3d",
        "covered": 0.45,
        "stained": true,
        "positive": true
      },
      "propsSchema": [
        {
          "key": "color",
          "type": "string",
          "default": "#4c8b3d",
          "desc": "叶绿素未脱色底色"
        },
        {
          "key": "covered",
          "type": "number",
          "default": 0.45,
          "desc": "铝箔遮光对照区域比例 0~1"
        },
        {
          "key": "stained",
          "type": "boolean",
          "default": true,
          "desc": "是否滴加碘液显色（见光部分变深蓝）"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        2,
        2.4,
        4.5
      ],
      "target": [
        0,
        1.35,
        0
      ],
      "usedInCount": 1,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "bio-vessel-mesh",
      "exportName": "BioVesselMesh",
      "zhName": "生物解剖组织着色单元",
      "category": "biology",
      "categoryZh": "生物解剖与显微模型",
      "discipline": "biology",
      "sourceSymbol": "me",
      "author": "extracted",
      "description": "为自定义生物解剖 BufferGeometry 赋能次表面微光生物组织材质的通用容器",
      "defaults": {
        "kind": "vascular",
        "transparent": false
      },
      "propsSchema": [
        {
          "key": "kind",
          "type": "string",
          "default": "vascular",
          "desc": "材质分类 'vascular' | 'bone' | 'petal' | 'epidermis' | 'plastid'"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        2,
        2.2,
        4
      ],
      "target": [
        0,
        1.2,
        0
      ],
      "usedInCount": 14,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "lung-bell-jar-model",
      "exportName": "LungBellJarModel",
      "zhName": "钟罩玻璃肺通气与膈肌运动装置",
      "category": "biology",
      "categoryZh": "生物解剖与显微模型",
      "discipline": "biology",
      "sourceSymbol": "LabBench",
      "author": "extracted",
      "description": "带钟罩玻璃瓶、Y形玻璃气管、左右肺泡气球及可伸缩膈肌橡皮膜的呼吸通气物理生物模拟器",
      "defaults": {
        "pull": 40
      },
      "propsSchema": [
        {
          "key": "pull",
          "type": "number",
          "default": 40,
          "desc": "膈肌橡皮膜下拉/上推行程 (-100~100)"
        }
      ],
      "showBench": false,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        2.9,
        3.8,
        8.2
      ],
      "target": [
        0,
        2.5,
        0
      ],
      "usedInCount": 1,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "bio-heart-model",
      "exportName": "BioHeartModel",
      "zhName": "人类心脏四腔立体解剖模型",
      "category": "biology",
      "categoryZh": "生物解剖与显微模型",
      "discipline": "biology",
      "sourceSymbol": "y",
      "author": "extracted",
      "description": "包含左右心房心室、主动脉/肺动脉、瓣膜以及体/肺循环动脉血流粒子动画的心脏立体模型",
      "defaults": {
        "spread": 35,
        "part": 0
      },
      "propsSchema": [
        {
          "key": "spread",
          "type": "number",
          "default": 35,
          "desc": "心房心室前壁展开观察量 (0~100)"
        },
        {
          "key": "part",
          "type": "number",
          "default": 0,
          "desc": "解剖结构焦点 0~6"
        }
      ],
      "showBench": false,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        2.8,
        4.1,
        10.2
      ],
      "target": [
        0.3,
        2.45,
        0
      ],
      "usedInCount": 1,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "bio-eye-model",
      "exportName": "BioEyeModel",
      "zhName": "人类眼球与晶状体成像模型",
      "category": "biology",
      "categoryZh": "生物解剖与显微模型",
      "discipline": "biology",
      "sourceSymbol": "y",
      "author": "extracted",
      "description": "高精度人眼解剖模型，含角膜、虹膜、变形晶状体、睫状体悬韧带与视神经",
      "defaults": {
        "spread": 40,
        "part": 0,
        "eyeNear": 0
      },
      "propsSchema": [
        {
          "key": "spread",
          "type": "number",
          "default": 40,
          "desc": "巩膜脉络膜视网膜剖开展开度 (0~100)"
        },
        {
          "key": "eyeNear",
          "type": "number",
          "default": 0,
          "desc": "晶状体近视调节模式 0/1"
        }
      ],
      "showBench": false,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        2.8,
        4.1,
        10.2
      ],
      "target": [
        0.3,
        2.45,
        0
      ],
      "usedInCount": 1,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "bio-ear-model",
      "exportName": "BioEarModel",
      "zhName": "人耳外/中/内耳与耳蜗模型",
      "category": "biology",
      "categoryZh": "生物解剖与显微模型",
      "discipline": "biology",
      "sourceSymbol": "y",
      "author": "extracted",
      "description": "展现耳廓、外耳道、鼓膜、听小骨链、半规管与螺旋耳蜗的人体听觉解剖模型",
      "defaults": {
        "spread": 35,
        "part": 0
      },
      "propsSchema": [
        {
          "key": "spread",
          "type": "number",
          "default": 35,
          "desc": "耳部解剖结构展开量"
        }
      ],
      "showBench": false,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        2.8,
        4.1,
        10.2
      ],
      "target": [
        0.3,
        2.45,
        0
      ],
      "usedInCount": 1,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "bio-kidney-model",
      "exportName": "BioKidneyModel",
      "zhName": "肾脏与肾单位立体解剖模型",
      "category": "biology",
      "categoryZh": "生物解剖与显微模型",
      "discipline": "biology",
      "sourceSymbol": "y",
      "author": "extracted",
      "description": "带皮质、髓质肾锥体、肾盂、肾动静脉血管及显微肾小球单位的三维模型",
      "defaults": {
        "spread": 40,
        "part": 0
      },
      "propsSchema": [
        {
          "key": "spread",
          "type": "number",
          "default": 40,
          "desc": "皮质髓质展开度"
        }
      ],
      "showBench": false,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        2.8,
        4.1,
        10.2
      ],
      "target": [
        0.3,
        2.45,
        0
      ],
      "usedInCount": 1,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "bio-joint-model",
      "exportName": "BioJointModel",
      "zhName": "膝关节软骨与韧带解剖模型",
      "category": "biology",
      "categoryZh": "生物解剖与显微模型",
      "discipline": "biology",
      "sourceSymbol": "y",
      "author": "extracted",
      "description": "含股骨头、关节窝、关节软骨面、关节囊及十字韧带的可屈曲骨关节解剖模型",
      "defaults": {
        "spread": 25,
        "angle": 15,
        "part": 0
      },
      "propsSchema": [
        {
          "key": "angle",
          "type": "number",
          "default": 15,
          "desc": "膝关节屈曲角度 (0~60°)"
        },
        {
          "key": "spread",
          "type": "number",
          "default": 25,
          "desc": "关节囊剖开展开度"
        }
      ],
      "showBench": false,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        2.8,
        4.1,
        10.2
      ],
      "target": [
        0.3,
        2.45,
        0
      ],
      "usedInCount": 1,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "bio-flower-model",
      "exportName": "BioFlowerModel",
      "zhName": "桃花完全花立体解剖模型",
      "category": "biology",
      "categoryZh": "生物解剖与显微模型",
      "discipline": "biology",
      "sourceSymbol": "y",
      "author": "extracted",
      "description": "带花萼、粉桃花瓣、25枚雄蕊花丝花药与中央雌蕊柱头子房胚珠剖面的被子植物花朵模型",
      "defaults": {
        "spread": 45,
        "part": 0
      },
      "propsSchema": [
        {
          "key": "spread",
          "type": "number",
          "default": 45,
          "desc": "花瓣与花蕊层次展开度 (0~100)"
        }
      ],
      "showBench": false,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        3.4,
        4.9,
        7.3
      ],
      "target": [
        0.3,
        2.45,
        0
      ],
      "usedInCount": 1,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "bio-root-tip-model",
      "exportName": "BioRootTipModel",
      "zhName": "植物根尖四分区立体模型",
      "category": "biology",
      "categoryZh": "生物解剖与显微模型",
      "discipline": "biology",
      "sourceSymbol": "y",
      "author": "extracted",
      "description": "包含根冠、分生区、伸长区、成熟区导管与立体根毛的显微植物根尖解剖模型",
      "defaults": {
        "spread": 30,
        "part": 0
      },
      "propsSchema": [
        {
          "key": "spread",
          "type": "number",
          "default": 30,
          "desc": "根冠至成熟区分段拉开间距"
        }
      ],
      "showBench": false,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        5,
        5.7,
        11.5
      ],
      "target": [
        0.3,
        2.8,
        0
      ],
      "usedInCount": 1,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "bio-leaf-structure-model",
      "exportName": "BioLeafStructureModel",
      "zhName": "叶片表皮气孔与叶肉剖面模型",
      "category": "biology",
      "categoryZh": "生物解剖与显微模型",
      "discipline": "biology",
      "sourceSymbol": "y",
      "author": "extracted",
      "description": "精细还原角质层、保卫细胞与气孔、栅栏叶肉、海绵组织与叶脉维管束的叶片切片模型",
      "defaults": {
        "spread": 40,
        "part": 0
      },
      "propsSchema": [
        {
          "key": "spread",
          "type": "number",
          "default": 40,
          "desc": "上下表皮、栅栏海绵组织展开度"
        }
      ],
      "showBench": false,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        2.8,
        4.1,
        10.2
      ],
      "target": [
        0.3,
        2.45,
        0
      ],
      "usedInCount": 1,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "bio-prokaryote-model",
      "exportName": "BioProkaryoteModel",
      "zhName": "原核细菌细胞立体模型",
      "category": "biology",
      "categoryZh": "生物解剖与显微模型",
      "discipline": "biology",
      "sourceSymbol": "y",
      "author": "extracted",
      "description": "包含荚膜、细胞壁、菌毛、摆动鞭毛、核糖体颗粒与拟核环状 DNA 的原核微生物细胞模型",
      "defaults": {
        "spread": 40,
        "part": 0
      },
      "propsSchema": [
        {
          "key": "spread",
          "type": "number",
          "default": 40,
          "desc": "荚膜细胞壁与拟核展开量"
        }
      ],
      "showBench": false,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        2.8,
        5.2,
        10.2
      ],
      "target": [
        0.4,
        2.5,
        0
      ],
      "usedInCount": 1,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "bio-membrane-model",
      "exportName": "BioMembraneModel",
      "zhName": "细胞膜磷脂双分子层流动镶嵌模型",
      "category": "biology",
      "categoryZh": "生物解剖与显微模型",
      "discipline": "biology",
      "sourceSymbol": "y",
      "author": "extracted",
      "description": "包含 400 个磷脂分子疏水尾亲水头、糖链糖被与可横向滑动通道蛋白的生物膜流动模型",
      "defaults": {
        "position": 0,
        "part": 0
      },
      "propsSchema": [
        {
          "key": "position",
          "type": "number",
          "default": 0,
          "desc": "通道载体膜蛋白在双分子层中的横向移动位置 (-80~80)"
        }
      ],
      "showBench": false,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        5,
        5.7,
        11
      ],
      "target": [
        0.3,
        2.45,
        0
      ],
      "usedInCount": 1,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "bio-pcr-cycler",
      "exportName": "BioPCRCycler",
      "zhName": "PCR 热循环仪与 DNA 扩增模型",
      "category": "biology",
      "categoryZh": "生物解剖与显微模型",
      "discipline": "biology",
      "sourceSymbol": "y",
      "author": "extracted",
      "description": "结合热循环仪 12 孔铝槽 PCR 管阵列与分子尺度引物延伸双链 DNA 的生科仪器模型",
      "defaults": {
        "stage": 2,
        "cycles": 3,
        "primers": 1
      },
      "propsSchema": [
        {
          "key": "stage",
          "type": "number",
          "default": 2,
          "desc": "温度阶段 0=95℃变性 1=55℃退火 2=72℃延伸"
        },
        {
          "key": "cycles",
          "type": "number",
          "default": 3,
          "desc": "PCR 循环次数 (0~15)"
        }
      ],
      "showBench": false,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        2.8,
        4.1,
        10.2
      ],
      "target": [
        0.3,
        2.45,
        0
      ],
      "usedInCount": 1,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "bio-dna-model",
      "exportName": "BioDNAModel",
      "zhName": "DNA 双螺旋半保留复制分子模型",
      "category": "biology",
      "categoryZh": "生物解剖与显微模型",
      "discipline": "biology",
      "sourceSymbol": "y",
      "author": "extracted",
      "description": "展示解旋酶开叉、碱基互补配对（A-T / C-G）与前导/后随链合成的 DNA 立体分子模型",
      "defaults": {
        "stage": 1
      },
      "propsSchema": [
        {
          "key": "stage",
          "type": "number",
          "default": 1,
          "desc": "解旋与配对阶段 0~3"
        }
      ],
      "showBench": false,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        2.8,
        4.1,
        10.2
      ],
      "target": [
        0.3,
        2.45,
        0
      ],
      "usedInCount": 1,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "bio-ribosome-translation",
      "exportName": "BioRibosomeTranslation",
      "zhName": "核糖体 mRNA 蛋白质翻译复合体",
      "category": "biology",
      "categoryZh": "生物解剖与显微模型",
      "discipline": "biology",
      "sourceSymbol": "y",
      "author": "extracted",
      "description": "呈现核糖体大小亚基、mRNA 密码子轨道、tRNA 搬运氨基酸脱水缩合肽链的三维模型",
      "defaults": {
        "stage": 2,
        "codon": 1
      },
      "propsSchema": [
        {
          "key": "codon",
          "type": "number",
          "default": 1,
          "desc": "读码位置 0=AUG 1=GCU 2=UUU 3=UAA"
        }
      ],
      "showBench": false,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        2.8,
        4.1,
        10.2
      ],
      "target": [
        0.3,
        2.45,
        0
      ],
      "usedInCount": 1,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "chromatography-jar-setup",
      "exportName": "ChromatographyJarSetup",
      "zhName": "绿叶色素纸层析分离缸装置",
      "category": "biology",
      "categoryZh": "生物解剖与显微模型",
      "discipline": "biology",
      "sourceSymbol": "GlassVessel",
      "author": "extracted",
      "description": "包含层析试剂瓶、滴管、玻璃层析缸与四色色素带清晰分离的滤纸条装置",
      "defaults": {
        "stage": 2,
        "submerged": 0
      },
      "propsSchema": [
        {
          "key": "stage",
          "type": "number",
          "default": 2,
          "desc": "层析分离过程阶段 0~2"
        }
      ],
      "showBench": false,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        2.8,
        4.1,
        10.2
      ],
      "target": [
        0.3,
        2.45,
        0
      ],
      "usedInCount": 1,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "earth-globe",
      "exportName": "EarthGlobe",
      "zhName": "昼夜晨昏线 3D 地球仪球体",
      "category": "geography",
      "categoryZh": "地理天体与地形模型",
      "discipline": "geography",
      "sourceSymbol": "Gc",
      "author": "extracted",
      "description": "使用真实地球高清纹理、海洋高光、程序云层与大气瑞利散射边缘光环着色器的 3D 地球仪",
      "defaults": {
        "radius": 1.8,
        "light": [
          0.85,
          0.35,
          0.42
        ],
        "daylit": true
      },
      "propsSchema": [
        {
          "key": "radius",
          "type": "number",
          "default": 1.8,
          "desc": "地球球体半径"
        },
        {
          "key": "light",
          "type": "vec3",
          "default": [
            0.85,
            0.35,
            0.42
          ],
          "desc": "太阳平行光照方向向量"
        },
        {
          "key": "daylit",
          "type": "boolean",
          "default": true,
          "desc": "是否开启昼夜晨昏线真实明暗分割"
        }
      ],
      "showBench": false,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0,
        1.8,
        5.4
      ],
      "target": [
        0,
        0,
        0
      ],
      "usedInCount": 3,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "graticule-globe",
      "exportName": "GraticuleGlobe",
      "zhName": "经纬网球壳框架（含赤道与南北回归线）",
      "category": "geography",
      "categoryZh": "地理天体与地形模型",
      "discipline": "geography",
      "sourceSymbol": "m8",
      "author": "extracted",
      "description": "精确定位赤道（青色）、本初子午线（金色）及每隔 30° 经纬线的三维经纬球笼",
      "defaults": {
        "radius": 1.85,
        "full": true
      },
      "propsSchema": [
        {
          "key": "radius",
          "type": "number",
          "default": 1.85,
          "desc": "球壳经纬网半径"
        },
        {
          "key": "full",
          "type": "boolean",
          "default": true,
          "desc": "true 全经纬网格 / false 仅赤道与回归线"
        }
      ],
      "showBench": false,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0,
        1.8,
        5.4
      ],
      "target": [
        0,
        0,
        0
      ],
      "usedInCount": 2,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "geo-pin-marker",
      "exportName": "GeoPinMarker",
      "zhName": "地球表面经纬度追踪线圈",
      "category": "geography",
      "categoryZh": "地理天体与地形模型",
      "discipline": "geography",
      "sourceSymbol": "f8",
      "author": "extracted",
      "description": "沿指定经度线与纬度圈生成高亮相交标记的地理空间定位线架",
      "defaults": {
        "lat": 39.9,
        "lon": 116.4,
        "radius": 1.82
      },
      "propsSchema": [
        {
          "key": "lat",
          "type": "number",
          "default": 39.9,
          "desc": "纬度 (-90~90)"
        },
        {
          "key": "lon",
          "type": "number",
          "default": 116.4,
          "desc": "经度 (-180~180)"
        },
        {
          "key": "radius",
          "type": "number",
          "default": 1.82,
          "desc": "球面贴合半径"
        }
      ],
      "showBench": false,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0,
        1.8,
        5.2
      ],
      "target": [
        0,
        0,
        0
      ],
      "usedInCount": 1,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "sun-sphere",
      "exportName": "SunSphere",
      "zhName": "米粒组织与日冕 3D 太阳模型",
      "category": "geography",
      "categoryZh": "地理天体与地形模型",
      "discipline": "geography",
      "sourceSymbol": "$x",
      "author": "extracted",
      "description": "程序化太阳对流米粒噪声着色器光球 + 加法混合日冕外晕体积光层",
      "defaults": {
        "size": 1.5
      },
      "propsSchema": [
        {
          "key": "size",
          "type": "number",
          "default": 1.5,
          "desc": "太阳光球半径"
        }
      ],
      "showBench": false,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0,
        1.6,
        5
      ],
      "target": [
        0,
        0,
        0
      ],
      "usedInCount": 2,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "moon-sphere",
      "exportName": "MoonSphere",
      "zhName": "高分辨率月相 3D 月球模型",
      "category": "geography",
      "categoryZh": "地理天体与地形模型",
      "discipline": "geography",
      "sourceSymbol": "Vm",
      "author": "extracted",
      "description": "叠加真实月表全彩图与 LOLA 地形法线高程贴图呈现清晰环形山阴影与地球照灰光的 3D 月球",
      "defaults": {
        "radius": 1.65,
        "light": [
          0.85,
          0.2,
          0.5
        ],
        "observer": false
      },
      "propsSchema": [
        {
          "key": "radius",
          "type": "number",
          "default": 1.65,
          "desc": "月球半径"
        },
        {
          "key": "light",
          "type": "vec3",
          "default": [
            0.85,
            0.2,
            0.5
          ],
          "desc": "日光照射方向向量（控制盈亏月相）"
        },
        {
          "key": "observer",
          "type": "boolean",
          "default": false,
          "desc": "是否为地球观测扁平圆盘模式"
        }
      ],
      "showBench": false,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0,
        1.6,
        5.2
      ],
      "target": [
        0,
        0,
        0
      ],
      "usedInCount": 1,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "wind-flow-arrows",
      "exportName": "WindFlowArrows",
      "zhName": "立体大气环流 / 洋流动态箭头场",
      "category": "geography",
      "categoryZh": "地理天体与地形模型",
      "discipline": "geography",
      "sourceSymbol": "bi",
      "author": "extracted",
      "description": "沿平滑空间曲线高速推进的 InstancedMesh 大气/热力环流与表深层洋流三维矢流场",
      "defaults": {
        "scale": 1.4,
        "routes": [
          {
            "points": [
              [
                -1.8,
                0.35,
                0.5
              ],
              [
                -0.5,
                0.95,
                0.1
              ],
              [
                0.9,
                0.7,
                -0.3
              ],
              [
                1.9,
                0.2,
                -0.6
              ]
            ],
            "color": "#79d8f0",
            "speed": 0.25
          },
          {
            "points": [
              [
                1.9,
                1.1,
                0.4
              ],
              [
                0.5,
                0.4,
                0.1
              ],
              [
                -0.8,
                0.65,
                -0.2
              ],
              [
                -1.8,
                1.2,
                -0.5
              ]
            ],
            "color": "#ffab70",
            "speed": 0.22
          }
        ]
      },
      "propsSchema": [
        {
          "key": "routes",
          "type": "object[]",
          "default": [],
          "desc": "三维流线数组 [{ points, color, speed }]"
        },
        {
          "key": "scale",
          "type": "number",
          "default": 1.4,
          "desc": "箭矢放大系数"
        }
      ],
      "showBench": false,
      "needsTime": true,
      "interactiveToggle": null,
      "camera": [
        2.4,
        2.8,
        5.2
      ],
      "target": [
        0,
        0.6,
        0
      ],
      "usedInCount": 3,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "coastal-water-plane",
      "exportName": "CoastalWaterPlane",
      "zhName": "海岸地形与动态波浪海面模型",
      "category": "geography",
      "categoryZh": "地理天体与地形模型",
      "discipline": "geography",
      "sourceSymbol": "ep",
      "author": "extracted",
      "description": "结合陆地植被斜坡、海岸线粒子波形动画与折射水体的地理海岸地貌沙盘模块",
      "defaults": {
        "coast": true,
        "daylight": 1
      },
      "propsSchema": [
        {
          "key": "coast",
          "type": "boolean",
          "default": true,
          "desc": "是否开启海岸波浪粒子与浪花拍岸着色器"
        },
        {
          "key": "daylight",
          "type": "number",
          "default": 1,
          "desc": "昼夜光照强度 0~1"
        }
      ],
      "showBench": false,
      "needsTime": true,
      "interactiveToggle": null,
      "camera": [
        5.5,
        5,
        9.2
      ],
      "target": [
        0,
        0.6,
        0
      ],
      "usedInCount": 1,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "terrain-block",
      "exportName": "TerrainBlock",
      "zhName": "地质剖面底层方基座",
      "category": "geography",
      "categoryZh": "地理天体与地形模型",
      "discipline": "geography",
      "sourceSymbol": "kn",
      "author": "extracted",
      "description": "地貌与海底地形实验常用的深海蓝灰地质剖面基岩托座",
      "defaults": {
        "width": 4.5,
        "depth": 2.8,
        "top": 0.4,
        "thickness": 0.5,
        "color": "#203745"
      },
      "propsSchema": [
        {
          "key": "width",
          "type": "number",
          "default": 4.5,
          "desc": "基座长度"
        },
        {
          "key": "depth",
          "type": "number",
          "default": 2.8,
          "desc": "基座纵深"
        },
        {
          "key": "thickness",
          "type": "number",
          "default": 0.5,
          "desc": "地质底座厚度"
        }
      ],
      "showBench": false,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        3.2,
        3.2,
        5.8
      ],
      "target": [
        0,
        0.2,
        0
      ],
      "usedInCount": 10,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "landform-terrain-mesh",
      "exportName": "LandformTerrainMesh",
      "zhName": "连续函数山地地形地貌块",
      "category": "geography",
      "categoryZh": "地理天体与地形模型",
      "discipline": "geography",
      "sourceSymbol": "hp",
      "author": "extracted",
      "description": "按二维高程函数实时生山体剖面、地表法线凹凸纹理与基岩剖面的地形沙盘原语",
      "defaults": {
        "shade": 0.65
      },
      "propsSchema": [
        {
          "key": "shade",
          "type": "number",
          "default": 0.65,
          "desc": "植被绿化着色深浅因子"
        }
      ],
      "showBench": false,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        5.5,
        4.8,
        9
      ],
      "target": [
        0,
        0.8,
        0
      ],
      "usedInCount": 2,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "contour-topography-model",
      "exportName": "ContourTopographyModel",
      "zhName": "等高线山体与地形剖切模型",
      "category": "geography",
      "categoryZh": "地理天体与地形模型",
      "discipline": "geography",
      "sourceSymbol": "LabBench",
      "author": "extracted",
      "description": "含双峰马鞍部山体高程沙盘、立体金色等高线投影与动态剖面切片的综合地理模型",
      "defaults": {
        "level": 500,
        "transect": 0
      },
      "propsSchema": [
        {
          "key": "level",
          "type": "number",
          "default": 500,
          "desc": "等高线高程水准切面 (150~850 m)"
        },
        {
          "key": "transect",
          "type": "number",
          "default": 0,
          "desc": "纵剖面切割坐标偏移 (-90~90)"
        }
      ],
      "showBench": false,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        -0.3,
        4.6,
        12.2
      ],
      "target": [
        0,
        1.1,
        0
      ],
      "usedInCount": 1,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "plate-tectonics-model",
      "exportName": "PlateTectonicsModel",
      "zhName": "板块俯冲碰撞与地震火山带模型",
      "category": "geography",
      "categoryZh": "地理天体与地形模型",
      "discipline": "geography",
      "sourceSymbol": "LabBench",
      "author": "extracted",
      "description": "呈现岩石圈洋陆板块俯冲消亡带、海沟弧后火山岩浆柱与裂谷生长边界的立体地质模型",
      "defaults": {
        "mode": 0,
        "amount": 60
      },
      "propsSchema": [
        {
          "key": "mode",
          "type": "number",
          "default": 0,
          "desc": "边界类型 0=汇聚俯冲 1=张裂生长 2=转换断层"
        },
        {
          "key": "amount",
          "type": "number",
          "default": 60,
          "desc": "板块错动行程 0~100"
        }
      ],
      "showBench": false,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        -0.3,
        4.6,
        12.2
      ],
      "target": [
        0,
        1.2,
        0
      ],
      "usedInCount": 1,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "folds-faults-model",
      "exportName": "FoldsFaultsModel",
      "zhName": "褶皱背斜/向斜与断层地质模型",
      "category": "geography",
      "categoryZh": "地理天体与地形模型",
      "discipline": "geography",
      "sourceSymbol": "LabBench",
      "author": "extracted",
      "description": "高清多色沉积岩层褶皱挤压弯折与上下盘正/逆断层滑移地质构造剖面模型",
      "defaults": {
        "mode": 0,
        "intensity": 65
      },
      "propsSchema": [
        {
          "key": "mode",
          "type": "number",
          "default": 0,
          "desc": "地质构造模式 0=背斜向斜褶皱 1=正逆断层地垒地堑"
        },
        {
          "key": "intensity",
          "type": "number",
          "default": 65,
          "desc": "地质挤压/错动形变程度 0~100"
        }
      ],
      "showBench": false,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        -0.3,
        4.6,
        12.2
      ],
      "target": [
        0,
        1.2,
        0
      ],
      "usedInCount": 1,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "alluvial-fan-model",
      "exportName": "AlluvialFanModel",
      "zhName": "山前冲积扇河谷沉积地貌模型",
      "category": "geography",
      "categoryZh": "地理天体与地形模型",
      "discipline": "geography",
      "sourceSymbol": "LabBench",
      "author": "extracted",
      "description": "含高耸分水岭峡谷、山麓扇顶散流分叉河道与扇缘沉积砾石粒序的三维冲积扇模型",
      "defaults": {
        "supply": 60,
        "slope": 12
      },
      "propsSchema": [
        {
          "key": "supply",
          "type": "number",
          "default": 60,
          "desc": "山区物源泥沙供输量"
        },
        {
          "key": "slope",
          "type": "number",
          "default": 12,
          "desc": "河谷山口坡降"
        }
      ],
      "showBench": false,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        -0.3,
        4.6,
        12.2
      ],
      "target": [
        0,
        1.2,
        0
      ],
      "usedInCount": 1,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "resistance-box",
      "exportName": "ResistanceBox",
      "zhName": "电阻箱",
      "category": "electricity",
      "categoryZh": "电学与磁学",
      "discipline": "physics",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "四旋钮十进式电阻箱（0~9999 Ω），四个旋钮指针随读数联动的标准课标器材",
      "defaults": {
        "value": 1234,
        "terminals": true
      },
      "propsSchema": [
        {
          "key": "value",
          "type": "number",
          "default": 1234,
          "desc": "电阻值 (Ω)，按四位十进拆到四个旋钮"
        },
        {
          "key": "terminals",
          "type": "boolean",
          "default": true,
          "desc": "是否显示红黑接线柱"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.8345454545454545,
        1.6948051948051948,
        1.7883116883116883
      ],
      "target": [
        0,
        0.906,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "multimeter",
      "exportName": "Multimeter",
      "zhName": "指针式多用电表",
      "category": "electricity",
      "categoryZh": "电学与磁学",
      "discipline": "physics",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "带弧形刻度盘、量程选择旋钮与红黑表笔的指针式多用电表",
      "defaults": {
        "value": 1.5,
        "range": 10,
        "mode": "DCV"
      },
      "propsSchema": [
        {
          "key": "value",
          "type": "number",
          "default": 1.5,
          "desc": "表盘示数"
        },
        {
          "key": "range",
          "type": "number",
          "default": 10,
          "desc": "所选量程满偏值"
        },
        {
          "key": "mode",
          "type": "string",
          "default": "DCV",
          "desc": "挡位标签（DCV/ACV/DCA/Ω）"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.8938636363636362,
        2.0762987012987013,
        1.9154220779220776
      ],
      "target": [
        0,
        1.244,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "dry-cell",
      "exportName": "DryCell",
      "zhName": "干电池",
      "category": "electricity",
      "categoryZh": "电学与磁学",
      "discipline": "physics",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "1.5 V 锌锰干电池（金属帽、正极凸起与红色包皮）",
      "defaults": {
        "voltage": 1.5,
        "showLabel": true
      },
      "propsSchema": [
        {
          "key": "voltage",
          "type": "number",
          "default": 1.5,
          "desc": "标称电压 (V)"
        },
        {
          "key": "showLabel",
          "type": "boolean",
          "default": true,
          "desc": "是否显示白色标签环"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.5670000000000001,
        1.57,
        1.215
      ],
      "target": [
        0,
        1.0412,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "battery-holder",
      "exportName": "BatteryHolder",
      "zhName": "电池盒",
      "category": "electricity",
      "categoryZh": "电学与磁学",
      "discipline": "physics",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "可装 1~4 节干电池的串联电池盒，带弹簧负极与接线柱",
      "defaults": {
        "cells": 2
      },
      "propsSchema": [
        {
          "key": "cells",
          "type": "number",
          "default": 2,
          "desc": "装入的干电池节数 (1~4)"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.5727272727272726,
        1.4704545454545455,
        1.2272727272727273
      ],
      "target": [
        0,
        0.9319999999999999,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "electromagnet",
      "exportName": "Electromagnet",
      "zhName": "电磁铁",
      "category": "electricity",
      "categoryZh": "电学与磁学",
      "discipline": "physics",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "U 形铁芯、双线圈、衔铁与挂钩组成的电磁铁，可演示匝数对磁力的影响",
      "defaults": {
        "turns": 300,
        "powered": true
      },
      "propsSchema": [
        {
          "key": "turns",
          "type": "number",
          "default": 300,
          "desc": "单个线圈匝数（影响绕线密度）"
        },
        {
          "key": "powered",
          "type": "boolean",
          "default": true,
          "desc": "是否通电"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.809181818181818,
        1.9506493506493505,
        1.7339610389610387
      ],
      "target": [
        0,
        1.1972,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "horseshoe-magnet",
      "exportName": "HorseshoeMagnet",
      "zhName": "蹄形磁铁",
      "category": "electricity",
      "categoryZh": "电学与磁学",
      "discipline": "physics",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "红蓝双极蹄形磁铁（弧形铁氧体磁体）",
      "defaults": {
        "polarity": 1,
        "showLabels": true
      },
      "propsSchema": [
        {
          "key": "polarity",
          "type": "number",
          "default": 1,
          "desc": "1 表示红极在左，-1 表示翻转"
        },
        {
          "key": "showLabels",
          "type": "boolean",
          "default": true,
          "desc": "是否显示极名片"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.5670000000000001,
        1.5,
        1.215
      ],
      "target": [
        0,
        0.9684,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "electric-motor",
      "exportName": "ElectricMotor",
      "zhName": "电动机原理模型",
      "category": "electricity",
      "categoryZh": "电学与磁学",
      "discipline": "physics",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "磁极、线圈转子、换向器与电刷组成的直流电动机原理模型",
      "defaults": {
        "running": true,
        "speed": 1
      },
      "propsSchema": [
        {
          "key": "running",
          "type": "boolean",
          "default": true,
          "desc": "是否通电转动"
        },
        {
          "key": "speed",
          "type": "number",
          "default": 1,
          "desc": "转速倍率"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.6545454545454545,
        1.6833766233766236,
        1.4025974025974026
      ],
      "target": [
        0,
        1.0724,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "hand-generator",
      "exportName": "HandGenerator",
      "zhName": "手摇发电机",
      "category": "electricity",
      "categoryZh": "电学与磁学",
      "discipline": "physics",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "手轮、皮带传动、机身与小灯泡组成的手摇发电机",
      "defaults": {
        "running": true,
        "crank": 0
      },
      "propsSchema": [
        {
          "key": "running",
          "type": "boolean",
          "default": true,
          "desc": "是否发电（点亮小灯泡）"
        },
        {
          "key": "crank",
          "type": "number",
          "default": 0,
          "desc": "手轮转角 (rad)"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.7363636363636363,
        1.7812987012987014,
        1.577922077922078
      ],
      "target": [
        0,
        1.0932,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "electric-bell",
      "exportName": "ElectricBell",
      "zhName": "电铃",
      "category": "electricity",
      "categoryZh": "电学与磁学",
      "discipline": "physics",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "电磁铁、衔铁、小锤与铃碗组成的直流电铃",
      "defaults": {
        "ringing": true
      },
      "propsSchema": [
        {
          "key": "ringing",
          "type": "boolean",
          "default": true,
          "desc": "是否通电振铃"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.5670000000000001,
        1.57,
        1.215
      ],
      "target": [
        0,
        1.0412,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "watt-hour-meter",
      "exportName": "WattHourMeter",
      "zhName": "电能表",
      "category": "electricity",
      "categoryZh": "电学与磁学",
      "discipline": "physics",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "带透明罩、铝转盘与四位计数窗的家用电能表",
      "defaults": {
        "reading": 1234,
        "spinning": true
      },
      "propsSchema": [
        {
          "key": "reading",
          "type": "number",
          "default": 1234,
          "desc": "计数窗读数 (kW·h)"
        },
        {
          "key": "spinning",
          "type": "boolean",
          "default": true,
          "desc": "转盘是否转动"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.6209999999999999,
        1.6714285714285715,
        1.3307142857142855
      ],
      "target": [
        0,
        1.0932,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "fuse-holder",
      "exportName": "FuseHolder",
      "zhName": "保险丝座",
      "category": "electricity",
      "categoryZh": "电学与磁学",
      "discipline": "physics",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "玻璃管熔丝与两端黄铜夹片的保险丝座，可切换熔断状态",
      "defaults": {
        "blown": false
      },
      "propsSchema": [
        {
          "key": "blown",
          "type": "boolean",
          "default": false,
          "desc": "是否熔断（熔丝断开并留黑点）"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.5670000000000001,
        1.42,
        1.215
      ],
      "target": [
        0,
        0.8852,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "test-pencil",
      "exportName": "TestPencil",
      "zhName": "试电笔",
      "category": "electricity",
      "categoryZh": "电学与磁学",
      "discipline": "physics",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "金属笔尖、氖管、限流电阻、弹簧与笔尾金属体组成的试电笔",
      "defaults": {
        "glowing": true
      },
      "propsSchema": [
        {
          "key": "glowing",
          "type": "boolean",
          "default": true,
          "desc": "氖管是否发光"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.7339090909090907,
        1.8389610389610391,
        1.5726623376623374
      ],
      "target": [
        0,
        1.1556,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "led-diode",
      "exportName": "LedDiode",
      "zhName": "发光二极管",
      "category": "electricity",
      "categoryZh": "电学与磁学",
      "discipline": "physics",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "透明封装发光二极管（长短脚区分正负），可切换发光颜色",
      "defaults": {
        "lit": true,
        "color": "#ff3b30"
      },
      "propsSchema": [
        {
          "key": "lit",
          "type": "boolean",
          "default": true,
          "desc": "是否发光"
        },
        {
          "key": "color",
          "type": "string",
          "default": "#ff3b30",
          "desc": "封装与发光颜色"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.5670000000000001,
        1.44,
        1.215
      ],
      "target": [
        0,
        0.906,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "parallel-plate-capacitor",
      "exportName": "ParallelPlateCapacitor",
      "zhName": "平行板电容器",
      "category": "electricity",
      "categoryZh": "电学与磁学",
      "discipline": "physics",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "间距可调的平行板电容器，附刻度导轨与接线柱",
      "defaults": {
        "gap": 0.18,
        "voltage": 0
      },
      "propsSchema": [
        {
          "key": "gap",
          "type": "number",
          "default": 0.18,
          "desc": "两板间距 (m)"
        },
        {
          "key": "voltage",
          "type": "number",
          "default": 0,
          "desc": "是否加电压（板间显示电场）"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.7363636363636363,
        1.7012987012987013,
        1.577922077922078
      ],
      "target": [
        0,
        1.01,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "magnetic-field-board",
      "exportName": "MagneticFieldBoard",
      "zhName": "磁场显示板",
      "category": "electricity",
      "categoryZh": "电学与磁学",
      "discipline": "physics",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "白色面板上以铁屑微粒呈现条形/蹄形磁铁磁场分布",
      "defaults": {
        "pattern": "bar",
        "showFilings": true
      },
      "propsSchema": [
        {
          "key": "pattern",
          "type": "string",
          "default": "bar",
          "desc": "'bar' 条形磁铁 / 'horseshoe' 蹄形磁铁"
        },
        {
          "key": "showFilings",
          "type": "boolean",
          "default": true,
          "desc": "是否显示铁屑"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.8181818181818181,
        1.6492207792207791,
        1.7532467532467533
      ],
      "target": [
        0,
        0.8748,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "dpdt-switch",
      "exportName": "DpdtSwitch",
      "zhName": "单刀双掷开关",
      "category": "electricity",
      "categoryZh": "电学与磁学",
      "discipline": "physics",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "三接线柱单刀双掷开关，刀片可左右切换",
      "defaults": {
        "position": 0
      },
      "propsSchema": [
        {
          "key": "position",
          "type": "number",
          "default": 0,
          "desc": "0 掷向左、1 居中、2 掷向右"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.5670000000000001,
        1.44,
        1.215
      ],
      "target": [
        0,
        0.906,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "galvanometer",
      "exportName": "Galvanometer",
      "zhName": "灵敏电流计",
      "category": "electricity",
      "categoryZh": "电学与磁学",
      "discipline": "physics",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "零位居中的灵敏电流计，用于电磁感应与微小电流演示",
      "defaults": {
        "value": 0.2
      },
      "propsSchema": [
        {
          "key": "value",
          "type": "number",
          "default": 0.2,
          "desc": "示数（-1~1，正负表示偏转方向）"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.5670000000000001,
        1.54,
        1.215
      ],
      "target": [
        0,
        1.01,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "vernier-caliper",
      "exportName": "VernierCaliper",
      "zhName": "游标卡尺",
      "category": "mechanics",
      "categoryZh": "力学与测量",
      "discipline": "physics",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "主尺、游标、内外量爪与深度尺组成的 0.1 mm 游标卡尺",
      "defaults": {
        "reading": 2.46
      },
      "propsSchema": [
        {
          "key": "reading",
          "type": "number",
          "default": 2.46,
          "desc": "读数 (mm)，驱动游标尺整体平移"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        1.4318181818181817,
        2.2636363636363637,
        3.068181818181818
      ],
      "target": [
        0,
        0.906,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "stopwatch",
      "exportName": "Stopwatch",
      "zhName": "机械秒表",
      "category": "mechanics",
      "categoryZh": "力学与测量",
      "discipline": "physics",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "表盘、大秒针、小分针与表冠组成的机械秒表",
      "defaults": {
        "seconds": 12.5
      },
      "propsSchema": [
        {
          "key": "seconds",
          "type": "number",
          "default": 12.5,
          "desc": "读数 (s)，同时驱动大秒针与小分针"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.5670000000000001,
        1.37,
        1.215
      ],
      "target": [
        0,
        0.8332,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "photogate",
      "exportName": "Photogate",
      "zhName": "光电门",
      "category": "mechanics",
      "categoryZh": "力学与测量",
      "discipline": "physics",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "U 形光电门（红外发射/接收对管）、立柱与底座",
      "defaults": {
        "blocked": false
      },
      "propsSchema": [
        {
          "key": "blocked",
          "type": "boolean",
          "default": false,
          "desc": "是否遮光（指示灯由绿转红）"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.6962727272727272,
        1.7831168831168833,
        1.4920129870129868
      ],
      "target": [
        0,
        1.1348,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "spark-timer",
      "exportName": "SparkTimer",
      "zhName": "电火花计时器",
      "category": "mechanics",
      "categoryZh": "力学与测量",
      "discipline": "physics",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "电火花计时器、纸带与放电针组成的打点记录装置",
      "defaults": {
        "dots": 6
      },
      "propsSchema": [
        {
          "key": "dots",
          "type": "number",
          "default": 6,
          "desc": "纸带上的打点个数 (1~14)"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        1.0636363636363637,
        1.942987012987013,
        2.2792207792207795
      ],
      "target": [
        0,
        0.9372,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "hydrometer",
      "exportName": "Hydrometer",
      "zhName": "密度计",
      "category": "mechanics",
      "categoryZh": "力学与测量",
      "discipline": "physics",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "玻璃浮子、铅粒与刻度杆组成的液体密度计",
      "defaults": {
        "density": 1.1
      },
      "propsSchema": [
        {
          "key": "density",
          "type": "number",
          "default": 1.1,
          "desc": "被测液体密度 (g/cm³)，决定浸入深度"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.8938636363636362,
        2.0762987012987013,
        1.9154220779220776
      ],
      "target": [
        0,
        1.244,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "measuring-cup",
      "exportName": "MeasuringCup",
      "zhName": "量杯",
      "category": "mechanics",
      "categoryZh": "力学与测量",
      "discipline": "physics",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "带刻度与把手的锥形量杯，可设置液面高度",
      "defaults": {
        "fill": 0.5
      },
      "propsSchema": [
        {
          "key": "fill",
          "type": "number",
          "default": 0.5,
          "desc": "液面高度比例 (0~1)"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.5670000000000001,
        1.54,
        1.215
      ],
      "target": [
        0,
        1.01,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "plumb-bob",
      "exportName": "PlumbBob",
      "zhName": "重垂线",
      "category": "mechanics",
      "categoryZh": "力学与测量",
      "discipline": "physics",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "支架、细线与锥形铅锤组成的重垂线",
      "defaults": {
        "angle": 0
      },
      "propsSchema": [
        {
          "key": "angle",
          "type": "number",
          "default": 0,
          "desc": "摆线偏角 (rad)"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.9409090909090908,
        2.146103896103896,
        2.0162337662337664
      ],
      "target": [
        0,
        1.27,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "air-track",
      "exportName": "AirTrack",
      "zhName": "气垫导轨",
      "category": "mechanics",
      "categoryZh": "力学与测量",
      "discipline": "physics",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "带气孔的铝型材导轨、滑块与调平支脚",
      "defaults": {
        "tilt": 0,
        "gliderAt": 0.55
      },
      "propsSchema": [
        {
          "key": "tilt",
          "type": "number",
          "default": 0,
          "desc": "导轨倾角 (rad)"
        },
        {
          "key": "gliderAt",
          "type": "number",
          "default": 0.55,
          "desc": "滑块位置 (-0.9~0.9)"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        1.5954545454545455,
        2.5444805194805196,
        3.418831168831169
      ],
      "target": [
        0,
        1.036,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "spring-oscillator",
      "exportName": "SpringOscillator",
      "zhName": "弹簧振子",
      "category": "mechanics",
      "categoryZh": "力学与测量",
      "discipline": "physics",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "立柱支架、螺旋弹簧与配重球组成的弹簧振子",
      "defaults": {
        "stretch": 0.6
      },
      "propsSchema": [
        {
          "key": "stretch",
          "type": "number",
          "default": 0.6,
          "desc": "弹簧伸长量 (0~1)"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        1.129090909090909,
        2.425324675324675,
        2.4194805194805196
      ],
      "target": [
        0,
        1.374,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "tuning-fork",
      "exportName": "TuningFork",
      "zhName": "音叉",
      "category": "mechanics",
      "categoryZh": "力学与测量",
      "discipline": "physics",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "带共鸣箱的钢质音叉",
      "defaults": {
        "ringing": true
      },
      "propsSchema": [
        {
          "key": "ringing",
          "type": "boolean",
          "default": true,
          "desc": "是否振动（叉股张开并显示声波环）"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.809181818181818,
        1.9506493506493505,
        1.7339610389610387
      ],
      "target": [
        0,
        1.1972,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "newton-tube",
      "exportName": "NewtonTube",
      "zhName": "牛顿管",
      "category": "mechanics",
      "categoryZh": "力学与测量",
      "discipline": "physics",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "可抽真空的玻璃管，内装羽毛与金属片对比下落",
      "defaults": {
        "vacuum": true,
        "inverted": false
      },
      "propsSchema": [
        {
          "key": "vacuum",
          "type": "boolean",
          "default": true,
          "desc": "是否抽成真空"
        },
        {
          "key": "inverted",
          "type": "boolean",
          "default": false,
          "desc": "是否倒置（物体位于管口）"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        1.0145454545454544,
        2.016233766233766,
        2.174025974025974
      ],
      "target": [
        0,
        1.062,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "communicating-vessels",
      "exportName": "CommunicatingVessels",
      "zhName": "连通器",
      "category": "mechanics",
      "categoryZh": "力学与测量",
      "discipline": "physics",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "三种不同形状管体底部连通的连通器，液面自动齐平",
      "defaults": {
        "level": 0.55
      },
      "propsSchema": [
        {
          "key": "level",
          "type": "number",
          "default": 0.55,
          "desc": "液面高度比例 (0.05~0.9)"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.7715454545454543,
        1.8948051948051945,
        1.6533116883116878
      ],
      "target": [
        0,
        1.1764000000000001,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "u-tube-manometer",
      "exportName": "UTubeManometer",
      "zhName": "U 形压强计",
      "category": "mechanics",
      "categoryZh": "力学与测量",
      "discipline": "physics",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "带刻度板的 U 形玻璃管压强计，两侧液柱高度差可调",
      "defaults": {
        "delta": 0.12
      },
      "propsSchema": [
        {
          "key": "delta",
          "type": "number",
          "default": 0.12,
          "desc": "两侧液柱高度差 (m)"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.715090909090909,
        1.8110389610389608,
        1.5323376623376623
      ],
      "target": [
        0,
        1.1452,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "force-sensor",
      "exportName": "ForceSensor",
      "zhName": "数字力传感器",
      "category": "mechanics",
      "categoryZh": "力学与测量",
      "discipline": "physics",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "带液晶显示与挂钩的数字测力传感器",
      "defaults": {
        "value": 4.8
      },
      "propsSchema": [
        {
          "key": "value",
          "type": "number",
          "default": 4.8,
          "desc": "显示读数 (N)"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.5670000000000001,
        1.52,
        1.215
      ],
      "target": [
        0,
        0.9892000000000001,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "concave-lens",
      "exportName": "ConcaveLens",
      "zhName": "凹透镜",
      "category": "optics",
      "categoryZh": "光学仪器",
      "discipline": "physics",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "双凹玻璃透镜与黄铜镜架",
      "defaults": {
        "focal": -0.5,
        "showHolder": true
      },
      "propsSchema": [
        {
          "key": "focal",
          "type": "number",
          "default": -0.5,
          "desc": "焦距 (m)，负值表示发散"
        },
        {
          "key": "showHolder",
          "type": "boolean",
          "default": true,
          "desc": "是否显示镜架与底座"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.809181818181818,
        1.9506493506493505,
        1.7339610389610387
      ],
      "target": [
        0,
        1.1972,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "concave-mirror",
      "exportName": "ConcaveMirror",
      "zhName": "凹面镜",
      "category": "optics",
      "categoryZh": "光学仪器",
      "discipline": "physics",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "球面凹面反射镜与支架",
      "defaults": {
        "curvature": 0.55
      },
      "propsSchema": [
        {
          "key": "curvature",
          "type": "number",
          "default": 0.55,
          "desc": "球面曲率半径 (m)"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.809181818181818,
        1.9506493506493505,
        1.7339610389610387
      ],
      "target": [
        0,
        1.1972,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "convex-mirror",
      "exportName": "ConvexMirror",
      "zhName": "凸面镜",
      "category": "optics",
      "categoryZh": "光学仪器",
      "discipline": "physics",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "球面凸面反射镜与支架",
      "defaults": {
        "curvature": 0.4
      },
      "propsSchema": [
        {
          "key": "curvature",
          "type": "number",
          "default": 0.4,
          "desc": "球面曲率半径 (m)"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.809181818181818,
        1.9506493506493505,
        1.7339610389610387
      ],
      "target": [
        0,
        1.1972,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "glass-block",
      "exportName": "GlassBlock",
      "zhName": "玻璃砖",
      "category": "optics",
      "categoryZh": "光学仪器",
      "discipline": "physics",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "长方形光学玻璃砖，可显示入射与折射光线",
      "defaults": {
        "ior": 1.5,
        "beam": true
      },
      "propsSchema": [
        {
          "key": "ior",
          "type": "number",
          "default": 1.5,
          "desc": "折射率"
        },
        {
          "key": "beam",
          "type": "boolean",
          "default": true,
          "desc": "是否显示光线"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        1.0636363636363637,
        1.962987012987013,
        2.2792207792207795
      ],
      "target": [
        0,
        0.958,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "semicircular-glass",
      "exportName": "SemicircularGlass",
      "zhName": "半圆玻璃砖",
      "category": "optics",
      "categoryZh": "光学仪器",
      "discipline": "physics",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "带量角器底盘的半圆玻璃砖，用于测折射率",
      "defaults": {
        "angle": 0.6
      },
      "propsSchema": [
        {
          "key": "angle",
          "type": "number",
          "default": 0.6,
          "desc": "入射角 (rad)"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        1.0227272727272727,
        1.8740259740259742,
        2.1915584415584415
      ],
      "target": [
        0,
        0.906,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "color-filter",
      "exportName": "ColorFilter",
      "zhName": "滤光片",
      "category": "optics",
      "categoryZh": "光学仪器",
      "discipline": "physics",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "带框单色滤光片（红/绿/蓝可换）",
      "defaults": {
        "color": "#e23b3b",
        "showHolder": true
      },
      "propsSchema": [
        {
          "key": "color",
          "type": "string",
          "default": "#e23b3b",
          "desc": "滤光片颜色"
        },
        {
          "key": "showHolder",
          "type": "boolean",
          "default": true,
          "desc": "是否显示支架"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.7527272727272727,
        1.8668831168831168,
        1.612987012987013
      ],
      "target": [
        0,
        1.166,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "polarizer-pair",
      "exportName": "PolarizerPair",
      "zhName": "偏振片组",
      "category": "optics",
      "categoryZh": "光学仪器",
      "discipline": "physics",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "两片可相对旋转的偏振片与刻度盘",
      "defaults": {
        "angle": 0.8
      },
      "propsSchema": [
        {
          "key": "angle",
          "type": "number",
          "default": 0.8,
          "desc": "第二片相对第一片的转角 (rad)"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.8999999999999999,
        1.987142857142857,
        1.9285714285714286
      ],
      "target": [
        0,
        1.1452,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "optical-microscope",
      "exportName": "OpticalMicroscope",
      "zhName": "单目显微镜",
      "category": "optics",
      "categoryZh": "光学仪器",
      "discipline": "physics",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "镜座、镜臂、载物台、物镜转换器、目镜与反光镜组成的显微镜",
      "defaults": {
        "focus": 0.5,
        "magnification": 10
      },
      "propsSchema": [
        {
          "key": "focus",
          "type": "number",
          "default": 0.5,
          "desc": "调焦位置 (0~1)"
        },
        {
          "key": "magnification",
          "type": "number",
          "default": 10,
          "desc": "物镜倍率（≥40 显示油镜标）"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.8468181818181817,
        2.0064935064935066,
        1.8146103896103893
      ],
      "target": [
        0,
        1.218,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "telescope",
      "exportName": "Telescope",
      "zhName": "天文望远镜",
      "category": "optics",
      "categoryZh": "光学仪器",
      "discipline": "physics",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "三脚架、镜筒、目镜与寻星镜组成的折射望远镜",
      "defaults": {
        "tilt": 0.35
      },
      "propsSchema": [
        {
          "key": "tilt",
          "type": "number",
          "default": 0.35,
          "desc": "镜筒俯仰角 (rad)"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        1.3172727272727272,
        2.7045454545454546,
        2.8227272727272728
      ],
      "target": [
        0,
        1.478,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "pinhole-camera",
      "exportName": "PinholeCamera",
      "zhName": "小孔成像装置",
      "category": "optics",
      "categoryZh": "光学仪器",
      "discipline": "physics",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "暗箱、小孔板、半透明屏与烛焰组成的小孔成像装置",
      "defaults": {
        "holeSize": 0.02,
        "distance": 0.6
      },
      "propsSchema": [
        {
          "key": "holeSize",
          "type": "number",
          "default": 0.02,
          "desc": "小孔半径 (m)"
        },
        {
          "key": "distance",
          "type": "number",
          "default": 0.6,
          "desc": "小孔到屏的距离 (m)"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        1.0227272727272727,
        1.934025974025974,
        2.1915584415584415
      ],
      "target": [
        0,
        0.9684,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "diffraction-grating",
      "exportName": "DiffractionGrating",
      "zhName": "衍射光栅",
      "category": "optics",
      "categoryZh": "光学仪器",
      "discipline": "physics",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "带框光栅片（刻线密度可调）与支架",
      "defaults": {
        "linesPerMm": 300
      },
      "propsSchema": [
        {
          "key": "linesPerMm",
          "type": "number",
          "default": 300,
          "desc": "每毫米刻线数"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.809181818181818,
        1.9506493506493505,
        1.7339610389610387
      ],
      "target": [
        0,
        1.1972,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "test-tube",
      "exportName": "TestTube",
      "zhName": "试管",
      "category": "chemistry",
      "categoryZh": "化学器皿与加热",
      "discipline": "chemistry",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "圆底卷口试管，可设置液面与液体颜色",
      "defaults": {
        "size": 1,
        "fill": 0.4,
        "color": "#8fd0e8"
      },
      "propsSchema": [
        {
          "key": "size",
          "type": "number",
          "default": 1,
          "desc": "试管尺寸倍率"
        },
        {
          "key": "fill",
          "type": "number",
          "default": 0.4,
          "desc": "液面高度比例"
        },
        {
          "key": "color",
          "type": "string",
          "default": "#8fd0e8",
          "desc": "液体颜色"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.5670000000000001,
        1.48,
        1.215
      ],
      "target": [
        0,
        0.9476,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "test-tube-rack",
      "exportName": "TestTubeRack",
      "zhName": "试管架",
      "category": "chemistry",
      "categoryZh": "化学器皿与加热",
      "discipline": "chemistry",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "木质试管架与成排试管",
      "defaults": {
        "tubes": 4
      },
      "propsSchema": [
        {
          "key": "tubes",
          "type": "number",
          "default": 4,
          "desc": "试管数量 (1~6)"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.5670000000000001,
        1.46,
        1.215
      ],
      "target": [
        0,
        0.9268000000000001,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "funnel",
      "exportName": "Funnel",
      "zhName": "普通漏斗",
      "category": "chemistry",
      "categoryZh": "化学器皿与加热",
      "discipline": "chemistry",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "60° 锥角玻璃漏斗",
      "defaults": {
        "radius": 0.24
      },
      "propsSchema": [
        {
          "key": "radius",
          "type": "number",
          "default": 0.24,
          "desc": "漏斗口半径 (m)"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.5670000000000001,
        1.54,
        1.215
      ],
      "target": [
        0,
        1.01,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "thistle-funnel",
      "exportName": "ThistleFunnel",
      "zhName": "长颈漏斗",
      "category": "chemistry",
      "categoryZh": "化学器皿与加热",
      "discipline": "chemistry",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "带球形长颈的玻璃漏斗",
      "defaults": {
        "length": 0.5
      },
      "propsSchema": [
        {
          "key": "length",
          "type": "number",
          "default": 0.5,
          "desc": "长颈长度 (m)"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.5670000000000001,
        1.52,
        1.215
      ],
      "target": [
        0,
        0.9892000000000001,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "separatory-funnel",
      "exportName": "SeparatoryFunnel",
      "zhName": "分液漏斗",
      "category": "chemistry",
      "categoryZh": "化学器皿与加热",
      "discipline": "chemistry",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "梨形分液漏斗，含活塞、顶塞与双层液体",
      "defaults": {
        "layer": 0.5
      },
      "propsSchema": [
        {
          "key": "layer",
          "type": "number",
          "default": 0.5,
          "desc": "下层液体体积比例"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.809181818181818,
        1.9506493506493505,
        1.7339610389610387
      ],
      "target": [
        0,
        1.1972,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "evaporating-dish",
      "exportName": "EvaporatingDish",
      "zhName": "蒸发皿",
      "category": "chemistry",
      "categoryZh": "化学器皿与加热",
      "discipline": "chemistry",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "带嘴瓷蒸发皿，可设置液面",
      "defaults": {
        "fill": 0.35
      },
      "propsSchema": [
        {
          "key": "fill",
          "type": "number",
          "default": 0.35,
          "desc": "液面高度比例"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.5890909090909091,
        1.411038961038961,
        1.2623376623376623
      ],
      "target": [
        0,
        0.854,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "crucible",
      "exportName": "Crucible",
      "zhName": "坩埚",
      "category": "chemistry",
      "categoryZh": "化学器皿与加热",
      "discipline": "chemistry",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "带盖瓷坩埚",
      "defaults": {
        "covered": true
      },
      "propsSchema": [
        {
          "key": "covered",
          "type": "boolean",
          "default": true,
          "desc": "是否加盖"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.5670000000000001,
        1.4500000000000002,
        1.215
      ],
      "target": [
        0,
        0.9164,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "crucible-tongs",
      "exportName": "CrucibleTongs",
      "zhName": "坩埚钳",
      "category": "chemistry",
      "categoryZh": "化学器皿与加热",
      "discipline": "chemistry",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "长柄弯爪坩埚钳",
      "defaults": {
        "open": 0.2
      },
      "propsSchema": [
        {
          "key": "open",
          "type": "number",
          "default": 0.2,
          "desc": "钳口张开量 (rad)"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.5670000000000001,
        1.47,
        1.215
      ],
      "target": [
        0,
        0.9372,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "glass-rod",
      "exportName": "GlassRod",
      "zhName": "玻璃棒",
      "category": "chemistry",
      "categoryZh": "化学器皿与加热",
      "discipline": "chemistry",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "圆头玻璃搅拌棒",
      "defaults": {
        "length": 0.7
      },
      "propsSchema": [
        {
          "key": "length",
          "type": "number",
          "default": 0.7,
          "desc": "棒长 (m)"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.6218181818181818,
        1.3722077922077922,
        1.3324675324675326
      ],
      "target": [
        0,
        0.7812,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "spatula",
      "exportName": "Spatula",
      "zhName": "药匙",
      "category": "chemistry",
      "categoryZh": "化学器皿与加热",
      "discipline": "chemistry",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "一端匙一端铲的不锈钢药匙",
      "defaults": {},
      "propsSchema": [],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.5670000000000001,
        1.32,
        1.215
      ],
      "target": [
        0,
        0.7812,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "mortar-pestle",
      "exportName": "MortarPestle",
      "zhName": "研钵",
      "category": "chemistry",
      "categoryZh": "化学器皿与加热",
      "discipline": "chemistry",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "陶瓷研钵与研杵",
      "defaults": {
        "grind": 0.3
      },
      "propsSchema": [
        {
          "key": "grind",
          "type": "number",
          "default": 0.3,
          "desc": "研磨位置 (0~1)"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.5670000000000001,
        1.55,
        1.215
      ],
      "target": [
        0,
        1.0204,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "watch-glass",
      "exportName": "WatchGlass",
      "zhName": "表面皿",
      "category": "chemistry",
      "categoryZh": "化学器皿与加热",
      "discipline": "chemistry",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "浅凹形玻璃表面皿",
      "defaults": {
        "radius": 0.22
      },
      "propsSchema": [
        {
          "key": "radius",
          "type": "number",
          "default": 0.22,
          "desc": "表面皿半径 (m)"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.5670000000000001,
        1.35,
        1.215
      ],
      "target": [
        0,
        0.8124,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "petri-dish",
      "exportName": "PetriDish",
      "zhName": "培养皿",
      "category": "chemistry",
      "categoryZh": "化学器皿与加热",
      "discipline": "chemistry",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "玻璃培养皿（含皿盖与培养基）",
      "defaults": {
        "covered": false,
        "fill": 0.4
      },
      "propsSchema": [
        {
          "key": "covered",
          "type": "boolean",
          "default": false,
          "desc": "是否盖皿盖"
        },
        {
          "key": "fill",
          "type": "number",
          "default": 0.4,
          "desc": "培养基厚度比例"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.5670000000000001,
        1.35,
        1.215
      ],
      "target": [
        0,
        0.8124,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "volumetric-flask",
      "exportName": "VolumetricFlask",
      "zhName": "容量瓶",
      "category": "chemistry",
      "categoryZh": "化学器皿与加热",
      "discipline": "chemistry",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "带刻度线与磨口塞的容量瓶",
      "defaults": {
        "volume": 250,
        "fill": 0.6
      },
      "propsSchema": [
        {
          "key": "volume",
          "type": "number",
          "default": 250,
          "desc": "规格 (mL)"
        },
        {
          "key": "fill",
          "type": "number",
          "default": 0.6,
          "desc": "液面高度比例"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.6209999999999999,
        1.6714285714285715,
        1.3307142857142855
      ],
      "target": [
        0,
        1.0932,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "burette",
      "exportName": "Burette",
      "zhName": "酸式滴定管",
      "category": "chemistry",
      "categoryZh": "化学器皿与加热",
      "discipline": "chemistry",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "带刻度、活塞与尖嘴的酸式滴定管（含滴定管夹）",
      "defaults": {
        "reading": 12.5
      },
      "propsSchema": [
        {
          "key": "reading",
          "type": "number",
          "default": 12.5,
          "desc": "液面读数 (mL)"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.9409090909090908,
        2.146103896103896,
        2.0162337662337664
      ],
      "target": [
        0,
        1.27,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "pipette",
      "exportName": "Pipette",
      "zhName": "移液管",
      "category": "chemistry",
      "categoryZh": "化学器皿与加热",
      "discipline": "chemistry",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "胖肚移液管，带刻度线",
      "defaults": {
        "volume": 10
      },
      "propsSchema": [
        {
          "key": "volume",
          "type": "number",
          "default": 10,
          "desc": "规格 (mL)"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.5670000000000001,
        1.57,
        1.215
      ],
      "target": [
        0,
        1.0412,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "wash-bottle",
      "exportName": "WashBottle",
      "zhName": "洗瓶",
      "category": "chemistry",
      "categoryZh": "化学器皿与加热",
      "discipline": "chemistry",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "塑料洗瓶（瓶身、弯管与喷嘴）",
      "defaults": {
        "fill": 0.6,
        "squeeze": false
      },
      "propsSchema": [
        {
          "key": "fill",
          "type": "number",
          "default": 0.6,
          "desc": "液面高度比例"
        },
        {
          "key": "squeeze",
          "type": "boolean",
          "default": false,
          "desc": "是否挤出水滴"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.5670000000000001,
        1.55,
        1.215
      ],
      "target": [
        0,
        1.0204,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "gas-washing-bottle",
      "exportName": "GasWashingBottle",
      "zhName": "洗气瓶",
      "category": "chemistry",
      "categoryZh": "化学器皿与加热",
      "discipline": "chemistry",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "双孔塞洗气瓶，长进短出",
      "defaults": {
        "fill": 0.5
      },
      "propsSchema": [
        {
          "key": "fill",
          "type": "number",
          "default": 0.5,
          "desc": "液面高度比例"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.5670000000000001,
        1.52,
        1.215
      ],
      "target": [
        0,
        0.9892000000000001,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "drying-tube",
      "exportName": "DryingTube",
      "zhName": "干燥管",
      "category": "chemistry",
      "categoryZh": "化学器皿与加热",
      "discipline": "chemistry",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "球形干燥管，内装颗粒干燥剂",
      "defaults": {
        "granules": 14
      },
      "propsSchema": [
        {
          "key": "granules",
          "type": "number",
          "default": 14,
          "desc": "干燥剂颗粒数 (4~24)"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.7854545454545454,
        1.728051948051948,
        1.683116883116883
      ],
      "target": [
        0,
        0.9892000000000001,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "u-tube",
      "exportName": "UTube",
      "zhName": "U 形管",
      "category": "chemistry",
      "categoryZh": "化学器皿与加热",
      "discipline": "chemistry",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "装液 U 形玻璃管，两侧液面可不等",
      "defaults": {
        "delta": 0.08
      },
      "propsSchema": [
        {
          "key": "delta",
          "type": "number",
          "default": 0.08,
          "desc": "两侧液面高度差 (m)"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.5670000000000001,
        1.59,
        1.215
      ],
      "target": [
        0,
        1.062,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "tripod",
      "exportName": "Tripod",
      "zhName": "三脚架",
      "category": "chemistry",
      "categoryZh": "化学器皿与加热",
      "discipline": "chemistry",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "铁质三脚架",
      "defaults": {
        "height": 0.5
      },
      "propsSchema": [
        {
          "key": "height",
          "type": "number",
          "default": 0.5,
          "desc": "架高 (m)"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.5670000000000001,
        1.54,
        1.215
      ],
      "target": [
        0,
        1.01,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "clay-triangle",
      "exportName": "ClayTriangle",
      "zhName": "泥三角",
      "category": "chemistry",
      "categoryZh": "化学器皿与加热",
      "discipline": "chemistry",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "铁丝与陶瓷管组成的泥三角",
      "defaults": {},
      "propsSchema": [],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.5670000000000001,
        1.33,
        1.215
      ],
      "target": [
        0,
        0.7916,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "combustion-spoon",
      "exportName": "CombustionSpoon",
      "zhName": "燃烧匙",
      "category": "chemistry",
      "categoryZh": "化学器皿与加热",
      "discipline": "chemistry",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "铜质燃烧匙（可装硫粉/木炭）",
      "defaults": {
        "content": "sulfur"
      },
      "propsSchema": [
        {
          "key": "content",
          "type": "string",
          "default": "sulfur",
          "desc": "'sulfur' 硫粉 / 'carbon' 木炭"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.5670000000000001,
        1.37,
        1.215
      ],
      "target": [
        0,
        0.8332,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "ph-meter",
      "exportName": "PhMeter",
      "zhName": "pH 计",
      "category": "chemistry",
      "categoryZh": "化学器皿与加热",
      "discipline": "chemistry",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "笔式 pH 计（主机、显示屏与复合电极）",
      "defaults": {
        "value": 6.8
      },
      "propsSchema": [
        {
          "key": "value",
          "type": "number",
          "default": 6.8,
          "desc": "pH 读数（<7 显示酸性指示条）"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.5670000000000001,
        1.57,
        1.215
      ],
      "target": [
        0,
        1.0412,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "stereo-microscope",
      "exportName": "StereoMicroscope",
      "zhName": "体视显微镜",
      "category": "biology",
      "categoryZh": "生物解剖与显微模型",
      "discipline": "biology",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "双目体视显微镜（镜座、立柱、双目目镜与上下光源）",
      "defaults": {
        "focus": 0.5,
        "light": true
      },
      "propsSchema": [
        {
          "key": "focus",
          "type": "number",
          "default": 0.5,
          "desc": "调焦位置 (0~1)"
        },
        {
          "key": "light",
          "type": "boolean",
          "default": true,
          "desc": "底光源是否开启"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.809181818181818,
        1.9506493506493505,
        1.7339610389610387
      ],
      "target": [
        0,
        1.1972,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "glass-slide",
      "exportName": "GlassSlide",
      "zhName": "载玻片与盖玻片",
      "category": "biology",
      "categoryZh": "生物解剖与显微模型",
      "discipline": "biology",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "载玻片、盖玻片与染色标本",
      "defaults": {
        "specimen": true,
        "coverslip": true
      },
      "propsSchema": [
        {
          "key": "specimen",
          "type": "boolean",
          "default": true,
          "desc": "是否放置标本"
        },
        {
          "key": "coverslip",
          "type": "boolean",
          "default": true,
          "desc": "是否盖盖玻片"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.6381818181818182,
        1.387792207792208,
        1.3675324675324678
      ],
      "target": [
        0,
        0.7812,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "dissecting-tray",
      "exportName": "DissectingTray",
      "zhName": "解剖盘",
      "category": "biology",
      "categoryZh": "生物解剖与显微模型",
      "discipline": "biology",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "不锈钢解剖盘与蜡层",
      "defaults": {},
      "propsSchema": [],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.5670000000000001,
        1.34,
        1.215
      ],
      "target": [
        0,
        0.802,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "dissecting-kit",
      "exportName": "DissectingKit",
      "zhName": "解剖器械",
      "category": "biology",
      "categoryZh": "生物解剖与显微模型",
      "discipline": "biology",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "解剖刀、剪刀、镊子与解剖针",
      "defaults": {},
      "propsSchema": [],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.5890909090909091,
        1.361038961038961,
        1.2623376623376623
      ],
      "target": [
        0,
        0.802,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "magnifier",
      "exportName": "Magnifier",
      "zhName": "放大镜",
      "category": "biology",
      "categoryZh": "生物解剖与显微模型",
      "discipline": "biology",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "带柄双凸放大镜",
      "defaults": {
        "tilt": 0.5
      },
      "propsSchema": [
        {
          "key": "tilt",
          "type": "number",
          "default": 0.5,
          "desc": "镜面倾角 (rad)"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.5670000000000001,
        1.5,
        1.215
      ],
      "target": [
        0,
        0.9684,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "hemocytometer",
      "exportName": "Hemocytometer",
      "zhName": "血细胞计数板",
      "category": "biology",
      "categoryZh": "生物解剖与显微模型",
      "discipline": "biology",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "带网格的计数板、盖玻片与滴管",
      "defaults": {
        "grid": true
      },
      "propsSchema": [
        {
          "key": "grid",
          "type": "boolean",
          "default": true,
          "desc": "是否显示计数网格"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.6545454545454545,
        1.5233766233766235,
        1.4025974025974026
      ],
      "target": [
        0,
        0.906,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "water-bath",
      "exportName": "WaterBath",
      "zhName": "恒温水浴锅",
      "category": "biology",
      "categoryZh": "生物解剖与显微模型",
      "discipline": "biology",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "水浴锅、试管孔、温控旋钮与温度计",
      "defaults": {
        "temperature": 60
      },
      "propsSchema": [
        {
          "key": "temperature",
          "type": "number",
          "default": 60,
          "desc": "设定温度 (°C)"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.5670000000000001,
        1.52,
        1.215
      ],
      "target": [
        0,
        0.9892000000000001,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "incubator",
      "exportName": "Incubator",
      "zhName": "恒温培养箱",
      "category": "biology",
      "categoryZh": "生物解剖与显微模型",
      "discipline": "biology",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "带观察窗的培养箱、隔板与培养皿",
      "defaults": {
        "open": false,
        "shelves": 2
      },
      "propsSchema": [
        {
          "key": "open",
          "type": "boolean",
          "default": false,
          "desc": "是否开门"
        },
        {
          "key": "shelves",
          "type": "number",
          "default": 2,
          "desc": "隔板层数 (1~4)"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.715090909090909,
        1.8110389610389608,
        1.5323376623376623
      ],
      "target": [
        0,
        1.1452,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "sun-earth-moon",
      "exportName": "SunEarthMoon",
      "zhName": "三球仪",
      "category": "geography",
      "categoryZh": "地理天体与地形模型",
      "discipline": "geography",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "太阳、地球、月球与轨道支臂组成的三球仪",
      "defaults": {
        "phase": 0.5
      },
      "propsSchema": [
        {
          "key": "phase",
          "type": "number",
          "default": 0.5,
          "desc": "地球公转相位 (0~1)"
        }
      ],
      "showBench": false,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.9032727272727271,
        2.0902597402597403,
        1.9355844155844155
      ],
      "target": [
        0,
        1.2492,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "solar-system",
      "exportName": "SolarSystem",
      "zhName": "太阳系模型",
      "category": "geography",
      "categoryZh": "地理天体与地形模型",
      "discipline": "geography",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "太阳与八大行星轨道模型（轨道半径可缩放）",
      "defaults": {
        "spread": 1
      },
      "propsSchema": [
        {
          "key": "spread",
          "type": "number",
          "default": 1,
          "desc": "轨道展开倍率 (0.5~1.4)"
        }
      ],
      "showBench": false,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        2.3727272727272726,
        3.33974025974026,
        5.084415584415584
      ],
      "target": [
        0,
        1.0932,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "water-cycle",
      "exportName": "WaterCycle",
      "zhName": "水循环模型",
      "category": "geography",
      "categoryZh": "地理天体与地形模型",
      "discipline": "geography",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "山地、海洋、云层、降水与径流箭头组成的水循环模型",
      "defaults": {
        "rain": 0.6
      },
      "propsSchema": [
        {
          "key": "rain",
          "type": "number",
          "default": 0.6,
          "desc": "降水强度 (0~1)"
        }
      ],
      "showBench": false,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        1.08,
        2.258571428571429,
        2.3142857142857145
      ],
      "target": [
        0,
        1.2492,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "volcano",
      "exportName": "Volcano",
      "zhName": "火山模型",
      "category": "geography",
      "categoryZh": "地理天体与地形模型",
      "discipline": "geography",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "火山锥、火山口、岩浆流与喷发烟柱",
      "defaults": {
        "eruption": 0.6
      },
      "propsSchema": [
        {
          "key": "eruption",
          "type": "number",
          "default": 0.6,
          "desc": "喷发强度 (0~1)"
        }
      ],
      "showBench": false,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        1.08,
        2.258571428571429,
        2.3142857142857145
      ],
      "target": [
        0,
        1.2492,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "seismograph",
      "exportName": "Seismograph",
      "zhName": "地震仪",
      "category": "geography",
      "categoryZh": "地理天体与地形模型",
      "discipline": "geography",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "立柱框架、摆锤、记录鼓与记录笔",
      "defaults": {
        "swing": 0.2
      },
      "propsSchema": [
        {
          "key": "swing",
          "type": "number",
          "default": 0.2,
          "desc": "摆锤偏角 (rad)"
        }
      ],
      "showBench": false,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.9032727272727271,
        2.0902597402597403,
        1.9355844155844155
      ],
      "target": [
        0,
        1.2492,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "celestial-globe",
      "exportName": "CelestialGlobe",
      "zhName": "天球仪",
      "category": "geography",
      "categoryZh": "地理天体与地形模型",
      "discipline": "geography",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "天球、子午圈、地平圈与支架",
      "defaults": {
        "tilt": 0.4
      },
      "propsSchema": [
        {
          "key": "tilt",
          "type": "number",
          "default": 0.4,
          "desc": "天球倾角 (rad)"
        }
      ],
      "showBench": false,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.9409090909090908,
        2.146103896103896,
        2.0162337662337664
      ],
      "target": [
        0,
        1.27,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "electroscope",
      "exportName": "Electroscope",
      "zhName": "验电器",
      "category": "electricity",
      "categoryZh": "电学与磁学",
      "discipline": "physics",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "金属球、绝缘塞、黄铜杆与两片金箔组成的验电器，箔片张角随电荷量变化",
      "defaults": {
        "charge": 0.4,
        "grounded": false
      },
      "propsSchema": [
        {
          "key": "charge",
          "type": "number",
          "default": 0.4,
          "desc": "电荷量 (0~1)，决定金箔张角"
        },
        {
          "key": "grounded",
          "type": "boolean",
          "default": false,
          "desc": "是否用导线接地"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.5833636363636363,
        1.6155844155844157,
        1.250064935064935
      ],
      "target": [
        0,
        1.0724,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "friction-electrification-set",
      "exportName": "FrictionElectrificationSet",
      "zhName": "摩擦起电实验组",
      "category": "electricity",
      "categoryZh": "电学与磁学",
      "discipline": "physics",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "玻璃棒、橡胶棒、毛皮、丝绸与验电小球组成的摩擦起电实验组",
      "defaults": {
        "rubbed": true
      },
      "propsSchema": [
        {
          "key": "rubbed",
          "type": "boolean",
          "default": true,
          "desc": "是否已摩擦（显示带电微粒）"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.7527272727272727,
        1.616883116883117,
        1.612987012987013
      ],
      "target": [
        0,
        0.906,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "magdeburg-hemispheres",
      "exportName": "MagdeburgHemispheres",
      "zhName": "马德堡半球",
      "category": "electricity",
      "categoryZh": "电学与磁学",
      "discipline": "physics",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "一对带拉环的黄铜半球，可演示大气压压合后难以拉开",
      "defaults": {
        "separated": 0.15,
        "pumped": true
      },
      "propsSchema": [
        {
          "key": "separated",
          "type": "number",
          "default": 0.15,
          "desc": "两半球分开距离 (0~0.6)"
        },
        {
          "key": "pumped",
          "type": "boolean",
          "default": true,
          "desc": "是否抽成真空"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.5670000000000001,
        1.57,
        1.215
      ],
      "target": [
        0,
        1.0412,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "vacuum-bell-jar",
      "exportName": "VacuumBellJar",
      "zhName": "真空罩与抽气机",
      "category": "electricity",
      "categoryZh": "电学与磁学",
      "discipline": "physics",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "带密封底座的玻璃钟罩、罩内电铃与旁边的抽气机",
      "defaults": {
        "vacuum": 0.8,
        "ring": true
      },
      "propsSchema": [
        {
          "key": "vacuum",
          "type": "number",
          "default": 0.8,
          "desc": "真空度 (0~1)"
        },
        {
          "key": "ring",
          "type": "boolean",
          "default": true,
          "desc": "是否放电铃"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.8181818181818181,
        1.8392207792207793,
        1.7532467532467533
      ],
      "target": [
        0,
        1.0724,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "electromagnetic-relay",
      "exportName": "ElectromagneticRelay",
      "zhName": "电磁继电器",
      "category": "electricity",
      "categoryZh": "电学与磁学",
      "discipline": "physics",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "线圈、衔铁、弹簧与常开/常闭触点组成的电磁继电器",
      "defaults": {
        "energized": true
      },
      "propsSchema": [
        {
          "key": "energized",
          "type": "boolean",
          "default": true,
          "desc": "是否通电吸合"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.5670000000000001,
        1.44,
        1.215
      ],
      "target": [
        0,
        0.906,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "demountable-transformer",
      "exportName": "DemountableTransformer",
      "zhName": "可拆变压器",
      "category": "electricity",
      "categoryZh": "电学与磁学",
      "discipline": "physics",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "U 形铁芯可拆、原副线圈匝数可换的变压器模型",
      "defaults": {
        "ratio": 0.6,
        "ac": true
      },
      "propsSchema": [
        {
          "key": "ratio",
          "type": "number",
          "default": 0.6,
          "desc": "副线圈匝数比例 (0~1)"
        },
        {
          "key": "ac",
          "type": "boolean",
          "default": true,
          "desc": "是否接通交流"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.6545454545454545,
        1.6233766233766236,
        1.4025974025974026
      ],
      "target": [
        0,
        1.01,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "ampere-force-demo",
      "exportName": "AmpereForceDemo",
      "zhName": "安培力演示仪",
      "category": "electricity",
      "categoryZh": "电学与磁学",
      "discipline": "physics",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "蹄形磁铁、铜导轨与可滚动导体棒组成的安培力演示装置",
      "defaults": {
        "current": 0.6,
        "field": true
      },
      "propsSchema": [
        {
          "key": "current",
          "type": "number",
          "default": 0.6,
          "desc": "电流大小 (0~1)"
        },
        {
          "key": "field",
          "type": "boolean",
          "default": true,
          "desc": "是否放置磁铁"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.6545454545454545,
        1.6033766233766236,
        1.4025974025974026
      ],
      "target": [
        0,
        0.9892000000000001,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "oscilloscope",
      "exportName": "Oscilloscope",
      "zhName": "示波器",
      "category": "electricity",
      "categoryZh": "电学与磁学",
      "discipline": "physics",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "带荧光屏、栅格、扫描与增益旋钮的示波器",
      "defaults": {
        "amplitude": 0.7,
        "waveform": "sine"
      },
      "propsSchema": [
        {
          "key": "amplitude",
          "type": "number",
          "default": 0.7,
          "desc": "波形幅度 (0~1)"
        },
        {
          "key": "waveform",
          "type": "string",
          "default": "sine",
          "desc": "'sine' 正弦 / 'square' 方波"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.5670000000000001,
        1.52,
        1.215
      ],
      "target": [
        0,
        0.9892000000000001,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "cathode-ray-tube",
      "exportName": "CathodeRayTube",
      "zhName": "阴极射线管",
      "category": "electricity",
      "categoryZh": "电学与磁学",
      "discipline": "physics",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "带阴极、阳极、偏转线圈与荧光屏的阴极射线管",
      "defaults": {
        "on": true,
        "deflect": 0
      },
      "propsSchema": [
        {
          "key": "on",
          "type": "boolean",
          "default": true,
          "desc": "是否通电"
        },
        {
          "key": "deflect",
          "type": "number",
          "default": 0,
          "desc": "偏转量 (-1~1)"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.7363636363636363,
        1.6512987012987013,
        1.577922077922078
      ],
      "target": [
        0,
        0.958,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "faraday-cage",
      "exportName": "FaradayCage",
      "zhName": "静电屏蔽罩",
      "category": "electricity",
      "categoryZh": "电学与磁学",
      "discipline": "physics",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "金属网罩与罩内验电器，可演示静电屏蔽",
      "defaults": {
        "covered": true
      },
      "propsSchema": [
        {
          "key": "covered",
          "type": "boolean",
          "default": true,
          "desc": "是否盖上金属网盖"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.5670000000000001,
        1.54,
        1.215
      ],
      "target": [
        0,
        1.01,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "physical-balance",
      "exportName": "PhysicalBalance",
      "zhName": "物理天平",
      "category": "mechanics",
      "categoryZh": "力学与测量",
      "discipline": "physics",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "立柱、等臂横梁、双托盘与指针刻度组成的物理天平",
      "defaults": {
        "mass": 35.4,
        "balanced": true
      },
      "propsSchema": [
        {
          "key": "mass",
          "type": "number",
          "default": 35.4,
          "desc": "称量质量 (g)"
        },
        {
          "key": "balanced",
          "type": "boolean",
          "default": true,
          "desc": "横梁是否平衡"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.7363636363636363,
        1.7712987012987014,
        1.577922077922078
      ],
      "target": [
        0,
        1.0828,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "calorimeter",
      "exportName": "Calorimeter",
      "zhName": "量热器",
      "category": "mechanics",
      "categoryZh": "力学与测量",
      "discipline": "physics",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "双壁量热器、隔热盖、搅拌器与温度计",
      "defaults": {
        "level": 0.6,
        "temperature": 42
      },
      "propsSchema": [
        {
          "key": "level",
          "type": "number",
          "default": 0.6,
          "desc": "液面比例 (0~0.8)"
        },
        {
          "key": "temperature",
          "type": "number",
          "default": 42,
          "desc": "温度 (°C)"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.5670000000000001,
        1.57,
        1.215
      ],
      "target": [
        0,
        1.0412,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "fire-syringe",
      "exportName": "FireSyringe",
      "zhName": "压缩空气点火仪",
      "category": "mechanics",
      "categoryZh": "力学与测量",
      "discipline": "physics",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "厚壁玻璃筒、活塞与筒底硝化棉组成的压缩点火装置",
      "defaults": {
        "compressed": 0.7,
        "fired": true
      },
      "propsSchema": [
        {
          "key": "compressed",
          "type": "number",
          "default": 0.7,
          "desc": "活塞下压量 (0~1)"
        },
        {
          "key": "fired",
          "type": "boolean",
          "default": true,
          "desc": "是否点燃"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.5670000000000001,
        1.54,
        1.215
      ],
      "target": [
        0,
        1.01,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "combustion-engine-model",
      "exportName": "CombustionEngineModel",
      "zhName": "汽油机模型",
      "category": "mechanics",
      "categoryZh": "力学与测量",
      "discipline": "physics",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "气缸剖视、活塞、连杆、曲轴、气门与火花塞组成的四冲程模型",
      "defaults": {
        "angle": 0.6,
        "running": true
      },
      "propsSchema": [
        {
          "key": "angle",
          "type": "number",
          "default": 0.6,
          "desc": "曲轴转角 (rad)"
        },
        {
          "key": "running",
          "type": "boolean",
          "default": true,
          "desc": "是否点火运转"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.6545454545454545,
        1.6033766233766236,
        1.4025974025974026
      ],
      "target": [
        0,
        0.9892000000000001,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "wheel-axle",
      "exportName": "WheelAxle",
      "zhName": "轮轴",
      "category": "mechanics",
      "categoryZh": "力学与测量",
      "discipline": "physics",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "大轮、细轴与支架组成的轮轴，可演示省力",
      "defaults": {
        "ratio": 3,
        "load": 2
      },
      "propsSchema": [
        {
          "key": "ratio",
          "type": "number",
          "default": 3,
          "desc": "轮径比 (1~5)"
        },
        {
          "key": "load",
          "type": "number",
          "default": 2,
          "desc": "悬挂重物数量"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.5670000000000001,
        1.54,
        1.215
      ],
      "target": [
        0,
        1.01,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "suction-cup",
      "exportName": "SuctionCup",
      "zhName": "吸盘",
      "category": "mechanics",
      "categoryZh": "力学与测量",
      "discipline": "physics",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "橡胶吸盘、挂钩与重物，可演示大气压",
      "defaults": {
        "attached": true,
        "load": 2
      },
      "propsSchema": [
        {
          "key": "attached",
          "type": "boolean",
          "default": true,
          "desc": "是否吸附"
        },
        {
          "key": "load",
          "type": "number",
          "default": 2,
          "desc": "挂重数量"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.5670000000000001,
        1.47,
        1.215
      ],
      "target": [
        0,
        0.9372,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "centripetal-force-demo",
      "exportName": "CentripetalForceDemo",
      "zhName": "向心力演示器",
      "category": "mechanics",
      "categoryZh": "力学与测量",
      "discipline": "physics",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "转盘、两支测力筒、配重球与防护罩组成的向心力演示器",
      "defaults": {
        "speed": 0.6,
        "radius": 0.26
      },
      "propsSchema": [
        {
          "key": "speed",
          "type": "number",
          "default": 0.6,
          "desc": "转速 (0~1)"
        },
        {
          "key": "radius",
          "type": "number",
          "default": 0.26,
          "desc": "旋转半径 (m)"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.6054545454545454,
        1.5766233766233766,
        1.2974025974025973
      ],
      "target": [
        0,
        1.01,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "projectile-ramp",
      "exportName": "ProjectileRamp",
      "zhName": "平抛运动实验器",
      "category": "mechanics",
      "categoryZh": "力学与测量",
      "discipline": "physics",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "斜槽、可调高度支架、坐标记录板与重垂线",
      "defaults": {
        "height": 0.5,
        "ballAt": 0.65
      },
      "propsSchema": [
        {
          "key": "height",
          "type": "number",
          "default": 0.5,
          "desc": "释放高度 (m)"
        },
        {
          "key": "ballAt",
          "type": "number",
          "default": 0.65,
          "desc": "小球在斜槽上的位置 (0~1)"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.850909090909091,
        1.9503896103896108,
        1.8233766233766235
      ],
      "target": [
        0,
        1.1556,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "submarine-model",
      "exportName": "SubmarineModel",
      "zhName": "潜水艇模型",
      "category": "mechanics",
      "categoryZh": "力学与测量",
      "discipline": "physics",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "艇体、指挥台、水舱与螺旋桨组成的潜水艇模型",
      "defaults": {
        "depth": 0.5,
        "blowing": false
      },
      "propsSchema": [
        {
          "key": "depth",
          "type": "number",
          "default": 0.5,
          "desc": "下潜深度 (0~1)"
        },
        {
          "key": "blowing",
          "type": "boolean",
          "default": false,
          "desc": "是否排水上浮"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.7363636363636363,
        1.6612987012987013,
        1.577922077922078
      ],
      "target": [
        0,
        0.9684,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "piston-pump",
      "exportName": "PistonPump",
      "zhName": "活塞式抽水机",
      "category": "mechanics",
      "categoryZh": "力学与测量",
      "discipline": "physics",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "圆筒、活塞、连杆、把手与两个单向阀组成的抽水机模型",
      "defaults": {
        "angle": 0.4,
        "running": true
      },
      "propsSchema": [
        {
          "key": "angle",
          "type": "number",
          "default": 0.4,
          "desc": "把手转角 (rad)"
        },
        {
          "key": "running",
          "type": "boolean",
          "default": true,
          "desc": "是否出水"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.6586363636363636,
        1.7272727272727275,
        1.4113636363636364
      ],
      "target": [
        0,
        1.1139999999999999,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "clinical-thermometer",
      "exportName": "ClinicalThermometer",
      "zhName": "体温计",
      "category": "mechanics",
      "categoryZh": "力学与测量",
      "discipline": "physics",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "缩口玻璃管体温计，含水银柱与刻度",
      "defaults": {
        "temperature": 37.2
      },
      "propsSchema": [
        {
          "key": "temperature",
          "type": "number",
          "default": 37.2,
          "desc": "体温 (35~42 °C)"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.5670000000000001,
        1.32,
        1.215
      ],
      "target": [
        0,
        0.7812,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "digital-sensor",
      "exportName": "DigitalSensor",
      "zhName": "数字传感器",
      "category": "mechanics",
      "categoryZh": "力学与测量",
      "discipline": "physics",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "带液晶屏与探头的数字传感器，可切换温度/光照/声音/运动",
      "defaults": {
        "kind": "temperature",
        "value": 0.62
      },
      "propsSchema": [
        {
          "key": "kind",
          "type": "string",
          "default": "temperature",
          "desc": "'temperature' / 'light' / 'sound' / 'motion'"
        },
        {
          "key": "value",
          "type": "number",
          "default": 0.62,
          "desc": "显示值 (0~1)"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.5670000000000001,
        1.52,
        1.215
      ],
      "target": [
        0,
        0.9892000000000001,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "camera-model",
      "exportName": "CameraModel",
      "zhName": "照相机模型",
      "category": "optics",
      "categoryZh": "光学仪器",
      "discipline": "physics",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "机身、皮腔、镜头与毛玻璃取景屏组成的照相机模型",
      "defaults": {
        "focus": 0.5,
        "aperture": 0.5
      },
      "propsSchema": [
        {
          "key": "focus",
          "type": "number",
          "default": 0.5,
          "desc": "调焦 (0~1)"
        },
        {
          "key": "aperture",
          "type": "number",
          "default": 0.5,
          "desc": "光圈 (0~1)"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.5670000000000001,
        1.4500000000000002,
        1.215
      ],
      "target": [
        0,
        0.9164,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "projector-model",
      "exportName": "ProjectorModel",
      "zhName": "投影仪模型",
      "category": "optics",
      "categoryZh": "光学仪器",
      "discipline": "physics",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "光源、聚光镜、幻灯片夹与投影镜头",
      "defaults": {
        "distance": 0.7,
        "on": true
      },
      "propsSchema": [
        {
          "key": "distance",
          "type": "number",
          "default": 0.7,
          "desc": "投影距离 (m)"
        },
        {
          "key": "on",
          "type": "boolean",
          "default": true,
          "desc": "是否开灯"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.8999999999999999,
        1.8171428571428572,
        1.9285714285714286
      ],
      "target": [
        0,
        0.9684,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "spectrometer",
      "exportName": "Spectrometer",
      "zhName": "分光计",
      "category": "optics",
      "categoryZh": "光学仪器",
      "discipline": "physics",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "带角度盘的底座、准直管、可转望远镜与三棱镜台",
      "defaults": {
        "angle": 0.7
      },
      "propsSchema": [
        {
          "key": "angle",
          "type": "number",
          "default": 0.7,
          "desc": "望远镜转角 (rad)"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.5890909090909091,
        1.5610389610389612,
        1.2623376623376623
      ],
      "target": [
        0,
        1.01,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "oil-film-tray",
      "exportName": "OilFilmTray",
      "zhName": "油膜法实验盘",
      "category": "optics",
      "categoryZh": "光学仪器",
      "discipline": "physics",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "浅盘、水面、痱子粉层与油膜圆斑",
      "defaults": {
        "spread": 0.5,
        "dropped": true
      },
      "propsSchema": [
        {
          "key": "spread",
          "type": "number",
          "default": 0.5,
          "desc": "油膜扩展 (0~1)"
        },
        {
          "key": "dropped",
          "type": "boolean",
          "default": true,
          "desc": "是否滴入油酸"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.6545454545454545,
        1.4733766233766235,
        1.4025974025974026
      ],
      "target": [
        0,
        0.854,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "flat-bottom-flask",
      "exportName": "FlatBottomFlask",
      "zhName": "平底烧瓶",
      "category": "chemistry",
      "categoryZh": "化学器皿与加热",
      "discipline": "chemistry",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "平底圆身、带颈口的玻璃烧瓶",
      "defaults": {
        "fill": 0.45
      },
      "propsSchema": [
        {
          "key": "fill",
          "type": "number",
          "default": 0.45,
          "desc": "液面比例 (0~0.85)"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.5670000000000001,
        1.51,
        1.215
      ],
      "target": [
        0,
        0.9788,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "three-neck-flask",
      "exportName": "ThreeNeckFlask",
      "zhName": "三口烧瓶",
      "category": "chemistry",
      "categoryZh": "化学器皿与加热",
      "discipline": "chemistry",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "圆底三口烧瓶，中口与两个斜口",
      "defaults": {
        "fill": 0.4
      },
      "propsSchema": [
        {
          "key": "fill",
          "type": "number",
          "default": 0.4,
          "desc": "液面比例 (0~0.7)"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.5670000000000001,
        1.55,
        1.215
      ],
      "target": [
        0,
        1.0204,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "wide-mouth-bottle",
      "exportName": "WideMouthBottle",
      "zhName": "广口瓶",
      "category": "chemistry",
      "categoryZh": "化学器皿与加热",
      "discipline": "chemistry",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "磨砂广口试剂瓶与瓶塞，盛放固体",
      "defaults": {
        "fill": 0.5
      },
      "propsSchema": [
        {
          "key": "fill",
          "type": "number",
          "default": 0.5,
          "desc": "固体量比例 (0~0.85)"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.5670000000000001,
        1.54,
        1.215
      ],
      "target": [
        0,
        1.01,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "dropping-bottle",
      "exportName": "DroppingBottle",
      "zhName": "滴瓶",
      "category": "chemistry",
      "categoryZh": "化学器皿与加热",
      "discipline": "chemistry",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "带胶头滴管的棕色滴瓶",
      "defaults": {
        "fill": 0.6
      },
      "propsSchema": [
        {
          "key": "fill",
          "type": "number",
          "default": 0.6,
          "desc": "液面比例 (0~0.85)"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.5670000000000001,
        1.56,
        1.215
      ],
      "target": [
        0,
        1.0308000000000002,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "kipp-generator",
      "exportName": "KippGenerator",
      "zhName": "启普发生器",
      "category": "chemistry",
      "categoryZh": "化学器皿与加热",
      "discipline": "chemistry",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "球形漏斗、反应球、底座与活塞组成的气体发生器",
      "defaults": {
        "valve": 0.4
      },
      "propsSchema": [
        {
          "key": "valve",
          "type": "number",
          "default": 0.4,
          "desc": "活塞开度 (0~1)"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.7903636363636363,
        1.9227272727272726,
        1.6936363636363634
      ],
      "target": [
        0,
        1.1868,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "alcohol-blowtorch",
      "exportName": "AlcoholBlowtorch",
      "zhName": "酒精喷灯",
      "category": "chemistry",
      "categoryZh": "化学器皿与加热",
      "discipline": "chemistry",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "座式酒精喷灯，含预热盘、喷管与空气调节",
      "defaults": {
        "on": true,
        "flameSize": 1
      },
      "propsSchema": [
        {
          "key": "on",
          "type": "boolean",
          "default": true,
          "desc": "是否点燃"
        },
        {
          "key": "flameSize",
          "type": "number",
          "default": 1,
          "desc": "火焰大小"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.6021818181818182,
        1.6435064935064936,
        1.2903896103896104
      ],
      "target": [
        0,
        1.0828,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "buchner-funnel",
      "exportName": "BuchnerFunnel",
      "zhName": "布氏漏斗",
      "category": "chemistry",
      "categoryZh": "化学器皿与加热",
      "discipline": "chemistry",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "带多孔瓷板与下管的布氏漏斗",
      "defaults": {},
      "propsSchema": [],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.5670000000000001,
        1.49,
        1.215
      ],
      "target": [
        0,
        0.958,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "suction-flask",
      "exportName": "SuctionFlask",
      "zhName": "抽滤瓶",
      "category": "chemistry",
      "categoryZh": "化学器皿与加热",
      "discipline": "chemistry",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "带侧管的锥形抽滤瓶",
      "defaults": {
        "fill": 0.3
      },
      "propsSchema": [
        {
          "key": "fill",
          "type": "number",
          "default": 0.3,
          "desc": "滤液比例 (0~0.7)"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.5670000000000001,
        1.54,
        1.215
      ],
      "target": [
        0,
        1.01,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "desiccator",
      "exportName": "Desiccator",
      "zhName": "干燥器",
      "category": "chemistry",
      "categoryZh": "化学器皿与加热",
      "discipline": "chemistry",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "带多孔瓷板与磨口盖的干燥器",
      "defaults": {
        "covered": true
      },
      "propsSchema": [
        {
          "key": "covered",
          "type": "boolean",
          "default": true,
          "desc": "是否盖盖"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.5670000000000001,
        1.57,
        1.215
      ],
      "target": [
        0,
        1.0412,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "salt-bridge",
      "exportName": "SaltBridge",
      "zhName": "盐桥",
      "category": "chemistry",
      "categoryZh": "化学器皿与加热",
      "discipline": "chemistry",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "装琼脂饱和溶液的 U 形盐桥",
      "defaults": {},
      "propsSchema": [],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.5670000000000001,
        1.48,
        1.215
      ],
      "target": [
        0,
        0.9476,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "electrolysis-cell",
      "exportName": "ElectrolysisCell",
      "zhName": "电解槽",
      "category": "chemistry",
      "categoryZh": "化学器皿与加热",
      "discipline": "chemistry",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "玻璃电解槽、两支石墨电极与接线柱",
      "defaults": {
        "powered": true,
        "level": 0.55
      },
      "propsSchema": [
        {
          "key": "powered",
          "type": "boolean",
          "default": true,
          "desc": "是否通电（电极冒气泡）"
        },
        {
          "key": "level",
          "type": "number",
          "default": 0.55,
          "desc": "液面比例 (0~0.75)"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.5670000000000001,
        1.55,
        1.215
      ],
      "target": [
        0,
        1.0204,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "galvanic-cell",
      "exportName": "GalvanicCell",
      "zhName": "原电池装置",
      "category": "chemistry",
      "categoryZh": "化学器皿与加热",
      "discipline": "chemistry",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "锌半电池、铜半电池、盐桥与导线灯泡组成的原电池",
      "defaults": {
        "connected": true
      },
      "propsSchema": [
        {
          "key": "connected",
          "type": "boolean",
          "default": true,
          "desc": "是否接通导线"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.7363636363636363,
        1.7112987012987013,
        1.577922077922078
      ],
      "target": [
        0,
        1.0204,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "test-tube-brush",
      "exportName": "TestTubeBrush",
      "zhName": "试管刷",
      "category": "chemistry",
      "categoryZh": "化学器皿与加热",
      "discipline": "chemistry",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "铁丝骨架、螺旋刷毛与手柄",
      "defaults": {},
      "propsSchema": [],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.5670000000000001,
        1.38,
        1.215
      ],
      "target": [
        0,
        0.8436,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "spot-plate",
      "exportName": "SpotPlate",
      "zhName": "点滴板",
      "category": "chemistry",
      "categoryZh": "化学器皿与加热",
      "discipline": "chemistry",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "六孔白色点滴板，可滴加试剂",
      "defaults": {
        "drops": 3
      },
      "propsSchema": [
        {
          "key": "drops",
          "type": "number",
          "default": 3,
          "desc": "已滴孔数 (0~6)"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.5670000000000001,
        1.33,
        1.215
      ],
      "target": [
        0,
        0.7916,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "iron-ring",
      "exportName": "IronRing",
      "zhName": "铁圈",
      "category": "chemistry",
      "categoryZh": "化学器皿与加热",
      "discipline": "chemistry",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "铁架台用铁圈与固定夹",
      "defaults": {
        "radius": 0.14
      },
      "propsSchema": [
        {
          "key": "radius",
          "type": "number",
          "default": 0.14,
          "desc": "铁圈半径 (m)"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.5670000000000001,
        1.47,
        1.215
      ],
      "target": [
        0,
        0.9372,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "pipette-pump",
      "exportName": "PipettePump",
      "zhName": "洗耳球",
      "category": "chemistry",
      "categoryZh": "化学器皿与加热",
      "discipline": "chemistry",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "橡胶洗耳球，带锥形接口",
      "defaults": {},
      "propsSchema": [],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.5670000000000001,
        1.46,
        1.215
      ],
      "target": [
        0,
        0.9268000000000001,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "funnel-rack",
      "exportName": "FunnelRack",
      "zhName": "漏斗架",
      "category": "chemistry",
      "categoryZh": "化学器皿与加热",
      "discipline": "chemistry",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "木质漏斗架，带两层铁圈",
      "defaults": {
        "rings": 2
      },
      "propsSchema": [
        {
          "key": "rings",
          "type": "number",
          "default": 2,
          "desc": "铁圈层数 (1~3)"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.7715454545454543,
        1.8948051948051945,
        1.6533116883116878
      ],
      "target": [
        0,
        1.1764000000000001,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "cork-borer",
      "exportName": "CorkBorer",
      "zhName": "打孔器",
      "category": "chemistry",
      "categoryZh": "化学器皿与加热",
      "discipline": "chemistry",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "一套三支不同直径的打孔器与手柄",
      "defaults": {},
      "propsSchema": [],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.5670000000000001,
        1.3900000000000001,
        1.215
      ],
      "target": [
        0,
        0.854,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "wimshurst-machine",
      "exportName": "WimshurstMachine",
      "zhName": "感应起电机",
      "category": "electricity",
      "categoryZh": "电学与磁学",
      "discipline": "physics",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "双盘相对旋转感应起电机，玻璃介质盘带12片铝箔扇形贴片，配集电梳、两只莱顿瓶、放电叉球隙与摇柄，静电系列演示用",
      "defaults": {
        "speed": 0.35,
        "spark": true
      },
      "propsSchema": [
        {
          "key": "speed",
          "type": "number",
          "default": 0.35,
          "desc": "摇柄转速 0~1，驱动两盘相对反转与摇柄转角，≥0.55 时球隙出火花"
        },
        {
          "key": "spark",
          "type": "boolean",
          "default": true,
          "desc": "是否允许显示放电火花"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.6774545454545453,
        1.755194805194805,
        1.4516883116883115
      ],
      "target": [
        0,
        1.1244,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "geiger-counter",
      "exportName": "GeigerCounter",
      "zhName": "盖革计数器",
      "category": "electricity",
      "categoryZh": "电学与磁学",
      "discipline": "physics",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "后仰手持主机带表盘指针、量程旋钮、喇叭孔与计数指示灯，配圆柱铝探棒（端部黄铜环+云母探测窗），编织电缆相连",
      "defaults": {
        "reading": 0.45,
        "cps": 40
      },
      "propsSchema": [
        {
          "key": "reading",
          "type": "number",
          "default": 0.45,
          "desc": "表盘读数 0~1，驱动指针在弧形刻度上偏转"
        },
        {
          "key": "cps",
          "type": "number",
          "default": 40,
          "desc": "计数率，>20 时点亮计数指示灯"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.5670000000000001,
        1.395,
        1.215
      ],
      "target": [
        0,
        0.8592,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "data-logger",
      "exportName": "DataLogger",
      "zhName": "数据采集器",
      "category": "electricity",
      "categoryZh": "电学与磁学",
      "discipline": "physics",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "楔形斜面屏主机，点阵屏按通道数显示多条实时波形，顶部4通道BNC端口接入带色环的传感器探头线",
      "defaults": {
        "channels": 2,
        "display": 0.6
      },
      "propsSchema": [
        {
          "key": "channels",
          "type": "number",
          "default": 2,
          "desc": "接入传感器通道数 1~4（默认2），决定端口连线与屏上波形条数"
        },
        {
          "key": "display",
          "type": "number",
          "default": 0.6,
          "desc": "屏幕波形幅度 0~1，驱动点阵波形形状"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.5670000000000001,
        1.3900000000000001,
        1.215
      ],
      "target": [
        0,
        0.854,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "resonance-pendulum",
      "exportName": "ResonancePendulum",
      "zhName": "受迫振动和共振摆",
      "category": "mechanics",
      "categoryZh": "力学与测量",
      "discipline": "physics",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "黄铜横梁挂摆长渐变的四只单摆，中央驱动摆经钢簧片带动横梁，与驱动摆等长的摆以最大摆幅共振，带摆动参考弧线",
      "defaults": {
        "bobs": 4,
        "driveAmplitude": 0.35
      },
      "propsSchema": [
        {
          "key": "bobs",
          "type": "number",
          "default": 4,
          "desc": "单摆数量 3~4（默认4，摆长自0.52m渐减）"
        },
        {
          "key": "driveAmplitude",
          "type": "number",
          "default": 0.35,
          "desc": "驱动摆初始偏角弧度 0~0.8，等长摆按0.72倍随动"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.8844545454545454,
        2.0623376623376624,
        1.8952597402597402
      ],
      "target": [
        0,
        1.2388,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "barometer",
      "exportName": "Barometer",
      "zhName": "空盒气压计",
      "category": "mechanics",
      "categoryZh": "力学与测量",
      "discipline": "physics",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "座式黄铜圆壳空盒气压计，白底黑字270°刻度盘配红指针，顶部带悬挂环，木质底座黄铜立柱承托",
      "defaults": {
        "pressure": 101.3
      },
      "propsSchema": [
        {
          "key": "pressure",
          "type": "number",
          "default": 101.3,
          "desc": "气压读数 kPa（默认101.3，量程95~105线性映射指针-132°~+132°）"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.5670000000000001,
        1.54,
        1.215
      ],
      "target": [
        0,
        1.01,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "photoelectric-effect-demo",
      "exportName": "PhotoelectricEffectDemo",
      "zhName": "光电效应实验装置",
      "category": "optics",
      "categoryZh": "光学仪器",
      "discipline": "physics",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "底座上紫外灯管横照可调升降锌板，铜联线接验电器，金箔张角指示锌板带电状态，紫外灯可见紫光光束",
      "defaults": {
        "uvOn": true,
        "zincCharged": true
      },
      "propsSchema": [
        {
          "key": "uvOn",
          "type": "boolean",
          "default": true,
          "desc": "紫外灯是否开启，控制灯管发光与紫光光束"
        },
        {
          "key": "zincCharged",
          "type": "boolean",
          "default": true,
          "desc": "锌板是否带电，驱动验电器金箔张角（带电0.42rad/放电0.06rad）"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.6872727272727271,
        1.6895454545454545,
        1.4727272727272727
      ],
      "target": [
        0,
        1.0464,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "filter-paper",
      "exportName": "FilterPaper",
      "zhName": "滤纸",
      "category": "chemistry",
      "categoryZh": "化学器皿与加热",
      "discipline": "chemistry",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "三张圆形滤纸叠放（微卷曲+十字折痕），旁边一张折成四分之一圆锥待用，过滤实验耗材",
      "defaults": {
        "count": 3,
        "folded": true,
        "radius": 0.115
      },
      "propsSchema": [
        {
          "key": "count",
          "type": "number",
          "default": 3,
          "desc": "叠放张数 1~5"
        },
        {
          "key": "folded",
          "type": "boolean",
          "default": true,
          "desc": "是否附一张折成四分之一圆锥的滤纸"
        },
        {
          "key": "radius",
          "type": "number",
          "default": 0.115,
          "desc": "滤纸半径（米）"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.5670000000000001,
        1.35,
        1.215
      ],
      "target": [
        0,
        0.8124,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "delivery-adapter",
      "exportName": "DeliveryAdapter",
      "zhName": "牛角管",
      "category": "chemistry",
      "categoryZh": "化学器皿与加热",
      "discipline": "chemistry",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "玻璃弯管：一端长直管贴地，弯折成上翘出液短嘴，管口斜切带椭圆沿",
      "defaults": {
        "length": 0.26,
        "bendAngle": 115,
        "radius": 0.009
      },
      "propsSchema": [
        {
          "key": "length",
          "type": "number",
          "default": 0.26,
          "desc": "长直管长（米）"
        },
        {
          "key": "bendAngle",
          "type": "number",
          "default": 115,
          "desc": "弯折内角（度，常规110~120）"
        },
        {
          "key": "radius",
          "type": "number",
          "default": 0.009,
          "desc": "管外径半径（米）"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.5670000000000001,
        1.34,
        1.215
      ],
      "target": [
        0,
        0.802,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "rubber-tubing",
      "exportName": "RubberTubing",
      "zhName": "乳胶管",
      "category": "chemistry",
      "categoryZh": "化学器皿与加热",
      "discipline": "chemistry",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "灰白橡胶软管自然弯垂的一段：中段下垂弧+两端落地斜段与贴地余量，落点带压扁压痕",
      "defaults": {
        "length": 0.5,
        "color": "#d4d6cf"
      },
      "propsSchema": [
        {
          "key": "length",
          "type": "number",
          "default": 0.5,
          "desc": "管全长（米，决定弧与斜段比例）"
        },
        {
          "key": "color",
          "type": "string",
          "default": "#d4d6cf",
          "desc": "管体颜色"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.5670000000000001,
        1.37,
        1.215
      ],
      "target": [
        0,
        0.8332,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "pinch-clamp",
      "exportName": "PinchClamp",
      "zhName": "止水夹",
      "category": "chemistry",
      "categoryZh": "化学器皿与加热",
      "discipline": "chemistry",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "塑料簧式管夹：夹体+压臂+上下夹齿+扭簧，夹住一小段两端落地的乳胶管",
      "defaults": {
        "closed": true
      },
      "propsSchema": [
        {
          "key": "closed",
          "type": "boolean",
          "default": true,
          "desc": "夹合状态（true 夹紧 / false 松开）"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.5670000000000001,
        1.365,
        1.215
      ],
      "target": [
        0,
        0.828,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "platinum-wire",
      "exportName": "PlatinumWire",
      "zhName": "铂丝",
      "category": "chemistry",
      "categoryZh": "化学器皿与加热",
      "discipline": "chemistry",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "焰色反应用铂丝：细直银亮铂丝竖在玻璃柄棒顶端熔封，可选丝端小环",
      "defaults": {
        "length": 0.05,
        "rodLength": 0.13,
        "loop": false
      },
      "propsSchema": [
        {
          "key": "length",
          "type": "number",
          "default": 0.05,
          "desc": "铂丝露出长度（米）"
        },
        {
          "key": "rodLength",
          "type": "number",
          "default": 0.13,
          "desc": "玻璃柄棒长（米）"
        },
        {
          "key": "loop",
          "type": "boolean",
          "default": false,
          "desc": "丝端是否弯成小环"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.5670000000000001,
        1.385,
        1.215
      ],
      "target": [
        0,
        0.8488,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "safety-goggles",
      "exportName": "SafetyGoggles",
      "zhName": "护目镜",
      "category": "chemistry",
      "categoryZh": "化学器皿与加热",
      "discipline": "chemistry",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "一体透明镜片+黑色上下胶框+带透气孔侧护翼+向后微垂的弹性头带，平放台面",
      "defaults": {
        "vents": 4
      },
      "propsSchema": [
        {
          "key": "vents",
          "type": "number",
          "default": 4,
          "desc": "每侧透气孔数 0~6"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.5670000000000001,
        1.32,
        1.215
      ],
      "target": [
        0,
        0.7812,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "lab-coat",
      "exportName": "LabCoat",
      "zhName": "实验服",
      "category": "chemistry",
      "categoryZh": "化学器皿与加热",
      "discipline": "chemistry",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "白大褂搭在简易挂杆上：底座+立杆+挂钩，肩、前后身片、两袖、翻领、纽扣俱全",
      "defaults": {},
      "propsSchema": [],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.5670000000000001,
        1.59,
        1.215
      ],
      "target": [
        0,
        1.062,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "protective-gloves",
      "exportName": "ProtectiveGloves",
      "zhName": "防护手套",
      "category": "chemistry",
      "categoryZh": "化学器皿与加热",
      "discipline": "chemistry",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "一只自然摊开、一只横转对搭其上的蓝胶乳胶手套，五指用胶囊体",
      "defaults": {},
      "propsSchema": [],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.5670000000000001,
        1.315,
        1.215
      ],
      "target": [
        0,
        0.776,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "eyewash-station",
      "exportName": "EyewashStation",
      "zhName": "洗眼器",
      "category": "chemistry",
      "categoryZh": "化学器皿与加热",
      "discipline": "chemistry",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "立式洗眼器：铸铁底座+立管+双绿喷头+绿色手推踏板+进水支管与手轮",
      "defaults": {
        "flowOn": false
      },
      "propsSchema": [
        {
          "key": "flowOn",
          "type": "boolean",
          "default": false,
          "desc": "是否喷出水柱、水滴与地面积水"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.9032727272727271,
        2.0902597402597403,
        1.9355844155844155
      ],
      "target": [
        0,
        1.2492,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "fire-extinguisher",
      "exportName": "FireExtinguisher",
      "zhName": "灭火器",
      "category": "chemistry",
      "categoryZh": "化学器皿与加热",
      "discipline": "chemistry",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "红色瓶体+黑色胶管喇叭喷嘴+黄铜阀头压把+压力表+保险销铅封+底座",
      "defaults": {
        "pressurized": true
      },
      "propsSchema": [
        {
          "key": "pressurized",
          "type": "boolean",
          "default": true,
          "desc": "压力表指针指向绿区（否则倒向红区）"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.5670000000000001,
        1.53,
        1.215
      ],
      "target": [
        0,
        0.9996,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "first-aid-kit",
      "exportName": "FirstAidKit",
      "zhName": "急救箱",
      "category": "chemistry",
      "categoryZh": "化学器皿与加热",
      "discipline": "chemistry",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "白色急救箱：红十字标志+提手+黄铜搭扣+后沿铰链，开盖露出红色内衬与纱布盒",
      "defaults": {
        "lidOpen": 0
      },
      "propsSchema": [
        {
          "key": "lidOpen",
          "type": "number",
          "default": 0,
          "desc": "开盖程度 0~1，绕后沿上翻"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.5670000000000001,
        1.42,
        1.215
      ],
      "target": [
        0,
        0.8852,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "photosynthesis-demo",
      "exportName": "PhotosynthesisDemo",
      "zhName": "光合作用演示器",
      "category": "biology",
      "categoryZh": "生物解剖与显微模型",
      "discipline": "biology",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "玻璃钟罩内水槽养金鱼藻，倒扣漏斗收集氧气泡入倒置集气管，台灯从上方照射，lightOn 开灯、oxygenRate 驱动气泡串与集气段",
      "defaults": {
        "lightOn": true,
        "oxygenRate": 0.6
      },
      "propsSchema": [
        {
          "key": "lightOn",
          "type": "boolean",
          "default": true,
          "desc": "台灯是否点亮，驱动灯泡/光斑/杆上指示"
        },
        {
          "key": "oxygenRate",
          "type": "number",
          "default": 0.6,
          "desc": "光合放氧速率 0~1，驱动气泡串数量与集气管气段高度"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.5670000000000001,
        1.53,
        1.215
      ],
      "target": [
        0,
        0.9996,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "transpiration-demo",
      "exportName": "TranspirationDemo",
      "zhName": "蒸腾作用演示器",
      "category": "biology",
      "categoryZh": "生物解剖与显微模型",
      "discipline": "biology",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "带叶枝条经软木塞插在玻璃量管上，油膜封液面，transpired 驱动液面沿固定刻度下降、红色指针随动",
      "defaults": {
        "transpired": 0.35
      },
      "propsSchema": [
        {
          "key": "transpired",
          "type": "number",
          "default": 0.35,
          "desc": "已蒸腾水量 0~1，驱动量管液面高度与红色读数指针"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.5670000000000001,
        1.575,
        1.215
      ],
      "target": [
        0,
        1.0464,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "inoculating-loop",
      "exportName": "InoculatingLoop",
      "zhName": "接种环",
      "category": "biology",
      "categoryZh": "生物解剖与显微模型",
      "discipline": "biology",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "胶木隔热柄（防滑环+尾帽+黄铜箍）+铬丝前端，环丝带菌膜/直针两态，平放台面的微生物接种工具",
      "defaults": {
        "loopOpen": true
      },
      "propsSchema": [
        {
          "key": "loopOpen",
          "type": "boolean",
          "default": true,
          "desc": "前端形态，true=环丝（带菌膜），false=直针"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.5670000000000001,
        1.315,
        1.215
      ],
      "target": [
        0,
        0.776,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "autoclave",
      "exportName": "Autoclave",
      "zhName": "高压蒸汽灭菌锅",
      "category": "biology",
      "categoryZh": "生物解剖与显微模型",
      "discipline": "biology",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "立式圆罐高压灭菌锅，门盖螺栓+压力表+安全阀+控制面板，湿热灭菌用",
      "defaults": {
        "pressure": 0.6
      },
      "propsSchema": [
        {
          "key": "pressure",
          "type": "number",
          "default": 0.6,
          "desc": "锅内压力 0~1，驱动表针与指示灯"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.6398181818181818,
        1.6993506493506496,
        1.3710389610389613
      ],
      "target": [
        0,
        1.1036000000000001,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "laminar-flow-cabinet",
      "exportName": "LaminarFlowCabinet",
      "zhName": "超净工作台",
      "category": "biology",
      "categoryZh": "生物解剖与显微模型",
      "discipline": "biology",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "立式箱体：前斜玻璃窗+侧玻璃+内部多孔台面+顶部滤芯格栅与散流网，风机指示与层流气幕随 fanOn",
      "defaults": {
        "fanOn": true
      },
      "propsSchema": [
        {
          "key": "fanOn",
          "type": "boolean",
          "default": true,
          "desc": "风机与照明是否开启，点亮灯带/指示灯并显示下行气幕"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.8844545454545454,
        2.0623376623376624,
        1.8952597402597402
      ],
      "target": [
        0,
        1.2388,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "ecosystem-bottle",
      "exportName": "EcosystemBottle",
      "zhName": "生态缸",
      "category": "biology",
      "categoryZh": "生物解剖与显微模型",
      "discipline": "biology",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "密封玻璃生态缸：底土沙石水洼+苔藓草皮+小植物株+鹅卵石，顶盖可扣合（软木密封条）或绕后沿掀开",
      "defaults": {
        "sealed": true
      },
      "propsSchema": [
        {
          "key": "sealed",
          "type": "boolean",
          "default": true,
          "desc": "顶盖是否扣合，false 时玻璃盖向后掀开"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.5670000000000001,
        1.3900000000000001,
        1.215
      ],
      "target": [
        0,
        0.854,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "quadrat-frame",
      "exportName": "QuadratFrame",
      "zhName": "样方框",
      "category": "biology",
      "categoryZh": "生物解剖与显微模型",
      "discipline": "biology",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "四段铝管方框+四角铸铝直角接头（紧定螺栓+红色六角帽），边中点白胶带标记，大于0.5m自动加分区细绳，平放调查用",
      "defaults": {
        "size": 1
      },
      "propsSchema": [
        {
          "key": "size",
          "type": "number",
          "default": 1,
          "desc": "样方边长（米，0.3~1.2，默认1m，联动管长/接头位/分区绳）"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.8181818181818181,
        1.5592207792207793,
        1.7532467532467533
      ],
      "target": [
        0,
        0.7812,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "segregation-ratio-kit",
      "exportName": "SegregationRatioKit",
      "zhName": "性状分离比模拟实验装置",
      "category": "biology",
      "categoryZh": "生物解剖与显微模型",
      "discipline": "biology",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "甲/乙两只小桶各装红白两色彩球（约3:1），桶底为轴可倾斜倒球，前侧托盘承接，演示性状分离比",
      "defaults": {
        "ballCount": 12,
        "tilt": 0
      },
      "propsSchema": [
        {
          "key": "ballCount",
          "type": "number",
          "default": 12,
          "desc": "每桶彩球数（4~16，红白约3:1）"
        },
        {
          "key": "tilt",
          "type": "number",
          "default": 0,
          "desc": "两桶倾斜倒球程度（0~1）"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.5670000000000001,
        1.395,
        1.215
      ],
      "target": [
        0,
        0.8592,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "bio-skeleton-model",
      "exportName": "BioSkeletonModel",
      "zhName": "人体骨骼模型",
      "category": "biology",
      "categoryZh": "生物解剖与显微模型",
      "discipline": "biology",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "1:2站姿人体骨骼：颅骨/15节S弯脊柱/7对肋环+胸骨/骨盆/四肢简化骨段，挂杆底座，总高约0.9m",
      "defaults": {},
      "propsSchema": [],
      "showBench": false,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.8468181818181817,
        2.0064935064935066,
        1.8146103896103893
      ],
      "target": [
        0,
        1.218,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "bio-torso-model",
      "exportName": "BioTorsoModel",
      "zhName": "人体半身解剖模型",
      "category": "biology",
      "categoryZh": "生物解剖与显微模型",
      "discipline": "biology",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "半身躯干剖开：胸腔双肺+心脏+膈+肝胃肠器官块，organs 驱动器官整体微抬离（可拆演示），底座立杆",
      "defaults": {
        "organs": true
      },
      "propsSchema": [
        {
          "key": "organs",
          "type": "boolean",
          "default": true,
          "desc": "器官是否整体微抬离（可拆演示）"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.5670000000000001,
        1.485,
        1.215
      ],
      "target": [
        0,
        0.9528,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "bio-seed-model",
      "exportName": "BioSeedModel",
      "zhName": "种子结构模型",
      "category": "biology",
      "categoryZh": "生物解剖与显微模型",
      "discipline": "biology",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "放大豆科种子：种皮/两片子叶/胚芽胚轴胚根着色区分，木托碟+图例色点，cutaway 切换闭合/剖面",
      "defaults": {
        "cutaway": true
      },
      "propsSchema": [
        {
          "key": "cutaway",
          "type": "boolean",
          "default": true,
          "desc": "true 剖面示胚结构 / false 闭合整豆"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.5670000000000001,
        1.42,
        1.215
      ],
      "target": [
        0,
        0.8852,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "bio-virus-model",
      "exportName": "BioVirusModel",
      "zhName": "病毒模型",
      "category": "biology",
      "categoryZh": "生物解剖与显微模型",
      "discipline": "biology",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "T4噬菌体：低段数棱面头部+26粒衣壳珠列+螺旋尾鞘珠列+尾管+六棱基盘与六根两段折尾丝，立于底座",
      "defaults": {},
      "propsSchema": [],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.5670000000000001,
        1.445,
        1.215
      ],
      "target": [
        0,
        0.9112,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "bio-prepared-slides",
      "exportName": "BioPreparedSlides",
      "zhName": "生物玻片标本套装",
      "category": "biology",
      "categoryZh": "生物解剖与显微模型",
      "discipline": "biology",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "木盒装7片染色玻片（标签色带七色，各有盖片标本），盒盖后掀内衬绒布，一片斜立展示",
      "defaults": {
        "shown": 2
      },
      "propsSchema": [
        {
          "key": "shown",
          "type": "number",
          "default": 2,
          "desc": "斜立展示的玻片序号（0~6，越界自动收拢）"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.5670000000000001,
        1.36,
        1.215
      ],
      "target": [
        0,
        0.8228,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "insect-life-specimen",
      "exportName": "InsectLifeSpecimen",
      "zhName": "昆虫生活史标本",
      "category": "biology",
      "categoryZh": "生物解剖与显微模型",
      "discipline": "biology",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "家蚕生活史标本盒四格：卵（桑叶上卵粒）/幼虫（9节S弯蚕体）/蛹（三节纺锤）/成虫（双对翅蚕蛾），玻璃面盖",
      "defaults": {
        "stage": 3
      },
      "propsSchema": [
        {
          "key": "stage",
          "type": "number",
          "default": 3,
          "desc": "红点+铜针高亮的虫态（0卵/1幼虫/2蛹/3成虫）"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.5670000000000001,
        1.32,
        1.215
      ],
      "target": [
        0,
        0.7812,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "vertebrate-skeleton-specimen",
      "exportName": "VertebrateSkeletonSpecimen",
      "zhName": "脊椎动物骨骼标本",
      "category": "biology",
      "categoryZh": "生物解剖与显微模型",
      "discipline": "biology",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "兔/鸽骨骼标本：简化脊柱/肋/四肢/头骨固定于木底座双支杆（杆顶托环贴身），animal 切换兔或鸽",
      "defaults": {
        "animal": "rabbit"
      },
      "propsSchema": [
        {
          "key": "animal",
          "type": "string",
          "default": "rabbit",
          "desc": "取 'rabbit' 兔骨骼 / 'pigeon' 鸽骨骼"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.5670000000000001,
        1.4100000000000001,
        1.215
      ],
      "target": [
        0,
        0.8748,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "sundial",
      "exportName": "Sundial",
      "zhName": "日晷仪",
      "category": "geography",
      "categoryZh": "地理天体与地形模型",
      "discipline": "geography",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "木石底座+石制圆盘晷面（12时辰刻线）+倾斜铜晷针，shadowAngle 驱动晷面投影线方位",
      "defaults": {
        "shadowAngle": 0.35
      },
      "propsSchema": [
        {
          "key": "shadowAngle",
          "type": "number",
          "default": 0.35,
          "desc": "太阳时角 0~1，驱动晷面暗色投影线的方位角"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.5670000000000001,
        1.5,
        1.215
      ],
      "target": [
        0,
        0.9684,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "planisphere",
      "exportName": "Planisphere",
      "zhName": "活动星盘",
      "category": "geography",
      "categoryZh": "地理天体与地形模型",
      "discipline": "geography",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "黄铜座立式双圆盘：下层深蓝星图盘（星点+星座连线）+上层镂空地平窗口盘（粗环+辐条+指标片），中轴铆钉可转",
      "defaults": {
        "rotationHour": 8
      },
      "propsSchema": [
        {
          "key": "rotationHour",
          "type": "number",
          "default": 8,
          "desc": "时刻 0~24，驱动上层镂空窗口盘的转盘角"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.6774545454545453,
        1.755194805194805,
        1.4516883116883115
      ],
      "target": [
        0,
        1.1244,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "digital-globe",
      "exportName": "DigitalGlobe",
      "zhName": "多媒体球幕投影演示仪",
      "category": "geography",
      "categoryZh": "地理天体与地形模型",
      "discipline": "geography",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "立柱托举深色球幕（大陆色块+经纬网格线），底座控制面板带液晶条/旋钮/指示灯，displayMode 切换球面着色",
      "defaults": {
        "displayMode": "terrain"
      },
      "propsSchema": [
        {
          "key": "displayMode",
          "type": "string",
          "default": "terrain",
          "desc": "球面着色模式：terrain 地形 / climate 气候带色环 / night 夜光城市灯点"
        }
      ],
      "showBench": false,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        1.2419999999999998,
        2.592857142857143,
        2.661428571428571
      ],
      "target": [
        0,
        1.4364,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "stevenson-screen",
      "exportName": "StevensonScreen",
      "zhName": "百叶箱",
      "category": "geography",
      "categoryZh": "地理天体与地形模型",
      "discipline": "geography",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "白色百叶箱：双层错缝百叶条四壁+可开双层门盖+四条支腿+箱内小仪器+顶部双层盖与烟囱帽",
      "defaults": {
        "doorOpen": false
      },
      "propsSchema": [
        {
          "key": "doorOpen",
          "type": "boolean",
          "default": false,
          "desc": "门盖开合，true 时门盖绕左缘铰链向外翻开露出箱内"
        }
      ],
      "showBench": false,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.9973636363636361,
        2.22987012987013,
        2.137207792207792
      ],
      "target": [
        0,
        1.3012000000000001,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "wet-dry-bulb-thermometer",
      "exportName": "WetDryBulbThermometer",
      "zhName": "干湿球温度表",
      "category": "geography",
      "categoryZh": "地理天体与地形模型",
      "discipline": "geography",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "木挂板白底刻度，左右并排双温度计（干球/湿球），湿球带纱布套+小水杯+托板，顶部黄铜挂环",
      "defaults": {
        "dryTemp": 24,
        "wetTemp": 18
      },
      "propsSchema": [
        {
          "key": "dryTemp",
          "type": "number",
          "default": 24,
          "desc": "干球温度 0~50℃，驱动左支液柱高度"
        },
        {
          "key": "wetTemp",
          "type": "number",
          "default": 18,
          "desc": "湿球温度 0~50℃，驱动右支液柱高度"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.5670000000000001,
        1.54,
        1.215
      ],
      "target": [
        0,
        1.01,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "rain-gauge",
      "exportName": "RainGauge",
      "zhName": "雨量筒",
      "category": "geography",
      "categoryZh": "地理天体与地形模型",
      "discipline": "geography",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "铸铁底座+金属圆筒+顶部承水漏斗（带滤网），配套刻度玻璃量杯置于座侧，量杯水位随降水变化",
      "defaults": {
        "rainfall": 0.35
      },
      "propsSchema": [
        {
          "key": "rainfall",
          "type": "number",
          "default": 0.35,
          "desc": "降水量 0~1，驱动量杯水位与五道刻线的对应关系"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.5670000000000001,
        1.52,
        1.215
      ],
      "target": [
        0,
        0.9892000000000001,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "anemometer",
      "exportName": "Anemometer",
      "zhName": "风向风速仪",
      "category": "geography",
      "categoryZh": "地理天体与地形模型",
      "discipline": "geography",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "三脚架底座+立杆，杆顶风向标（箭头+尾翼+配重）与三杯式风杯组（横臂三杯+动感残影环）",
      "defaults": {
        "windSpeed": 0.5,
        "windDir": 0.3
      },
      "propsSchema": [
        {
          "key": "windSpeed",
          "type": "number",
          "default": 0.5,
          "desc": "风速 0~1.5，驱动风杯组旋转角与残影环浓度"
        },
        {
          "key": "windDir",
          "type": "number",
          "default": 0.3,
          "desc": "风向 0~1（映射整圈），驱动风向标方位"
        }
      ],
      "showBench": false,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        1.3172727272727272,
        2.7045454545454546,
        2.8227272727272728
      ],
      "target": [
        0,
        1.478,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "weather-station",
      "exportName": "WeatherStation",
      "zhName": "校园自动气象观测系统",
      "category": "geography",
      "categoryZh": "地理天体与地形模型",
      "discipline": "geography",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "混凝土基座+立杆集成站：顶部风向标+三杯风速杯，中部南倾太阳能板+百叶辐射罩，下部主机盒（液晶屏+状态灯+键盘）",
      "defaults": {
        "online": true,
        "windSpeed": 0.4,
        "windDir": 0.2
      },
      "propsSchema": [
        {
          "key": "online",
          "type": "boolean",
          "default": true,
          "desc": "在线状态，驱动液晶屏绿色数据条/离线黑屏与状态指示灯颜色"
        },
        {
          "key": "windSpeed",
          "type": "number",
          "default": 0.4,
          "desc": "风速 0~1.5，驱动顶部风杯组旋转角与残影环"
        },
        {
          "key": "windDir",
          "type": "number",
          "default": 0.2,
          "desc": "风向 0~1（映射整圈），驱动顶部风向标方位"
        }
      ],
      "showBench": false,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        1.5242727272727274,
        3.011688311688312,
        3.2662987012987017
      ],
      "target": [
        0,
        1.5924,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "earthquake-demo-model",
      "exportName": "EarthquakeDemoModel",
      "zhName": "地震演示模型",
      "category": "geography",
      "categoryZh": "地理天体与地形模型",
      "discipline": "geography",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "木质底板两地块沿斜断层错动（上盘抬升下盘下降），倾斜房屋与完好房屋对比，附挤压与升降震动箭头",
      "defaults": {
        "offset": 0.12
      },
      "propsSchema": [
        {
          "key": "offset",
          "type": "number",
          "default": 0.12,
          "desc": "断层垂直错距（米，0~0.22）"
        }
      ],
      "showBench": false,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        1.0636363636363637,
        2.072987012987013,
        2.2792207792207795
      ],
      "target": [
        0,
        1.0724,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "fluvial-landform-model",
      "exportName": "FluvialLandformModel",
      "zhName": "流水地貌模型",
      "category": "geography",
      "categoryZh": "地理天体与地形模型",
      "discipline": "geography",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "长条底板串联上游V形峡谷、中游蛇曲点坝、下游冲积扇与三角洲，蓝色河道蜿蜒入海，红色指示针高亮河段",
      "defaults": {
        "stage": 1
      },
      "propsSchema": [
        {
          "key": "stage",
          "type": "number",
          "default": 1,
          "desc": "高亮河段（0峡谷/1蛇曲/2冲积扇三角洲）"
        }
      ],
      "showBench": false,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        1.1454545454545453,
        2.050909090909091,
        2.4545454545454546
      ],
      "target": [
        0,
        0.9684,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "karst-landform-model",
      "exportName": "KarstLandformModel",
      "zhName": "喀斯特地貌模型",
      "category": "geography",
      "categoryZh": "地理天体与地形模型",
      "discipline": "geography",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "灰岩底座峰林石柱成排，前部剖开溶洞示石钟乳、石笋、石柱与地下暗河蓝色带",
      "defaults": {
        "cut": true
      },
      "propsSchema": [
        {
          "key": "cut",
          "type": "boolean",
          "default": true,
          "desc": "是否显示溶洞剖面（否时为完整灰岩）"
        }
      ],
      "showBench": false,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.9818181818181817,
        2.000064935064935,
        2.103896103896104
      ],
      "target": [
        0,
        1.0776,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "aeolian-landform-model",
      "exportName": "AeolianLandformModel",
      "zhName": "风蚀地貌模型",
      "category": "geography",
      "categoryZh": "地理天体与地形模型",
      "discipline": "geography",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "黄土底板布风蚀蘑菇（上大下小）、雅丹平行垄槽、新月形沙丘（弧背与两翼），三道红色风矢示主风向",
      "defaults": {
        "windDir": 0
      },
      "propsSchema": [
        {
          "key": "windDir",
          "type": "number",
          "default": 0,
          "desc": "主风风向（弧度，0为沿+x吹，联动风矢/垄槽/沙丘朝向）"
        }
      ],
      "showBench": false,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.9818181818181817,
        1.885064935064935,
        2.103896103896104
      ],
      "target": [
        0,
        0.958,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "glacial-landform-model",
      "exportName": "GlacialLandformModel",
      "zhName": "冰川地貌模型",
      "category": "geography",
      "categoryZh": "地理天体与地形模型",
      "discipline": "geography",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "山地底板示U形谷陡壁平底剖面、角峰、冰斗围椅凹地与白色冰川带冰舌，谷缘布冰碛色点",
      "defaults": {},
      "propsSchema": [],
      "showBench": false,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        1.0227272727272727,
        2.009025974025974,
        2.1915584415584415
      ],
      "target": [
        0,
        1.0464,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "five-landform-model",
      "exportName": "FiveLandformModel",
      "zhName": "五种地形模型",
      "category": "geography",
      "categoryZh": "地理天体与地形模型",
      "discipline": "geography",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "长条底板并排山地尖峰、高原平顶陡崖、盆地周高中低、平原河曲、丘陵缓丘五块微缩地形，各带黄铜立牌",
      "defaults": {},
      "propsSchema": [],
      "showBench": false,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        1.1454545454545453,
        2.040909090909091,
        2.4545454545454546
      ],
      "target": [
        0,
        0.958,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "earth-interior-model",
      "exportName": "EarthInteriorModel",
      "zhName": "地球内部构造模型",
      "category": "geography",
      "categoryZh": "地理天体与地形模型",
      "discipline": "geography",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "1/4剖切球：蓝绿地表壳带绿地斑块、黄橙地幔、红外地核、亮红内核，剖面同心圈层着色并附层位标牌",
      "defaults": {
        "cut": true
      },
      "propsSchema": [
        {
          "key": "cut",
          "type": "boolean",
          "default": true,
          "desc": "是否显示1/4剖切与圈层断面（否时为完整地球）"
        }
      ],
      "showBench": false,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.6021818181818182,
        1.6435064935064936,
        1.2903896103896104
      ],
      "target": [
        0,
        1.0828,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "rock-mineral-specimens",
      "exportName": "RockMineralSpecimens",
      "zhName": "岩石矿物标本",
      "category": "geography",
      "categoryZh": "地理天体与地形模型",
      "discipline": "geography",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "木盒六格分放花岗岩斑晶、玄武岩、石灰岩、石英晶簇、云母片、方解石菱面体，白标签与玻璃面盖",
      "defaults": {},
      "propsSchema": [],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.5670000000000001,
        1.33,
        1.215
      ],
      "target": [
        0,
        0.7916,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "fossil-specimens",
      "exportName": "FossilSpecimens",
      "zhName": "化石标本",
      "category": "geography",
      "categoryZh": "地理天体与地形模型",
      "discipline": "geography",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "标本盒四块灰岩石板浅浮雕：三叶虫分节、菊石螺旋、鱼形尾鳍、植物叶脉印痕，配白标签与玻璃盖",
      "defaults": {},
      "propsSchema": [],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.5670000000000001,
        1.3250000000000002,
        1.215
      ],
      "target": [
        0,
        0.7864,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "soil-specimens",
      "exportName": "SoilSpecimens",
      "zhName": "土壤标本",
      "category": "geography",
      "categoryZh": "地理天体与地形模型",
      "discipline": "geography",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "五格剖面箱并排砖红壤、红壤、紫色土、黑钙土、水稻土五色土柱，各柱表土到底土分层色带，格底白标签",
      "defaults": {},
      "propsSchema": [],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.5670000000000001,
        1.365,
        1.215
      ],
      "target": [
        0,
        0.828,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "geological-compass",
      "exportName": "GeologicalCompass",
      "zhName": "地质罗盘",
      "category": "geography",
      "categoryZh": "地理天体与地形模型",
      "discipline": "geography",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "方形黄铜翻盖罗盘：盖内镜面、方位刻度圈、红钢磁针、角部水准泡、侧倾角仪半圆刻度与指针",
      "defaults": {
        "lidOpen": 1.8,
        "needle": 0.4
      },
      "propsSchema": [
        {
          "key": "lidOpen",
          "type": "number",
          "default": 1.8,
          "desc": "翻盖开角（弧度，0合盖，默认1.8）"
        },
        {
          "key": "needle",
          "type": "number",
          "default": 0.4,
          "desc": "磁针方位（弧度）"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.5670000000000001,
        1.355,
        1.215
      ],
      "target": [
        0,
        0.8176,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "geological-hammer",
      "exportName": "GeologicalHammer",
      "zhName": "地质锤",
      "category": "geography",
      "categoryZh": "地理天体与地形模型",
      "discipline": "geography",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "一头平敲击面一头尖锥的钢头地质锤，木柄带皮条缠箍斜放台面，柄眼销钉与钢楔细节",
      "defaults": {
        "style": "pick"
      },
      "propsSchema": [
        {
          "key": "style",
          "type": "string",
          "default": "pick",
          "desc": "锤头形式：pick 尖头 / chisel 扁刃"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.5670000000000001,
        1.3450000000000002,
        1.215
      ],
      "target": [
        0,
        0.8072,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "china-relief-map",
      "exportName": "ChinaReliefMap",
      "zhName": "中国立体地形模型",
      "category": "geography",
      "categoryZh": "地理天体与地形模型",
      "discipline": "geography",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "立式支架承中国轮廓浮雕板，三级阶梯台地色块（青藏棕/中部黄/东部绿）+四大高原盆地平原凹凸起伏+海南台湾点+南海诸岛小图（九段虚线+岛点）+经纬细线",
      "defaults": {
        "region": "none"
      },
      "propsSchema": [
        {
          "key": "region",
          "type": "string",
          "default": "none",
          "desc": "高亮地形区（qingzang/tarim/junggar/neimenggu/huangtu/yungui/sichuan/dongbei/huabei/changjiang/dongnan/none，高亮块变红抬升加框）"
        }
      ],
      "showBench": false,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        1.4113636363636364,
        2.8441558441558445,
        3.0243506493506493
      ],
      "target": [
        0,
        1.53,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "world-relief-map",
      "exportName": "WorldReliefMap",
      "zhName": "世界立体地形模型",
      "category": "geography",
      "categoryZh": "地理天体与地形模型",
      "discipline": "geography",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "立式支架承世界浮雕板，七大洲色块起伏+四大洋蓝面+赤道红实线/回归线/极圈+山系起伏+八大岛屿点缀+大洲黄铜针铭牌，highlight 高亮某大洲变红加框",
      "defaults": {
        "highlight": "none",
        "labels": true
      },
      "propsSchema": [
        {
          "key": "highlight",
          "type": "string",
          "default": "none",
          "desc": "高亮大洲（asia/europe/africa/northamerica/southamerica/oceania/antarctica/none）"
        },
        {
          "key": "labels",
          "type": "boolean",
          "default": true,
          "desc": "各大洲铭牌开关，默认 true"
        }
      ],
      "showBench": false,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        1.4113636363636364,
        2.8441558441558445,
        3.0243506493506493
      ],
      "target": [
        0,
        1.53,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "soil-sampling-kit",
      "exportName": "SoilSamplingKit",
      "zhName": "土壤采样观察工具",
      "category": "geography",
      "categoryZh": "地理天体与地形模型",
      "discipline": "geography",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "帆布卷袋摊开分格摆放：方头铁锹（D字柄）+手铲+三只自封采样袋（内装三色土块）+pH试纸盒（四色试纸）+标签笔+记录卡，layout 切换卷起/摊开",
      "defaults": {
        "layout": "open"
      },
      "propsSchema": [
        {
          "key": "layout",
          "type": "string",
          "default": "open",
          "desc": "摆放状态：open 摊开 / rolled 卷起，默认 open"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.6136363636363636,
        1.3844155844155845,
        1.314935064935065
      ],
      "target": [
        0,
        0.802,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "handheld-gps",
      "exportName": "HandheldGps",
      "zhName": "手持GPS接收机",
      "category": "geography",
      "categoryZh": "地理天体与地形模型",
      "discipline": "geography",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "灰黄双色壳手持机：液晶屏（经纬度/海拔读数条+6格卫星信号条）+十字方向键+红绿功能键+顶部螺旋天线+腕带垂环，satellites 驱动信号格点亮数与读数明暗（0 为搜索态）",
      "defaults": {
        "satellites": 5
      },
      "propsSchema": [
        {
          "key": "satellites",
          "type": "number",
          "default": 5,
          "desc": "锁定卫星数 0~8，驱动屏上信号格与读数显示"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.5670000000000001,
        1.415,
        1.215
      ],
      "target": [
        0,
        0.88,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    },
    {
      "id": "gis-teaching-system",
      "exportName": "GisTeachingSystem",
      "zhName": "GIS教学系统",
      "category": "geography",
      "categoryZh": "地理天体与地形模型",
      "discipline": "geography",
      "sourceSymbol": null,
      "author": "handwritten",
      "description": "桌面工作站：显示器屏幕叠合底图/等高线层/道路层三层地图+侧边图层面板绿棕红三色标点亮状态+主机箱（电源键/指示灯/散热栅）+键盘+鼠标连线",
      "defaults": {
        "layer": "all"
      },
      "propsSchema": [
        {
          "key": "layer",
          "type": "string",
          "default": "all",
          "desc": "图层组合：basemap 仅底图 / contour 底图+等高线 / road 底图+道路 / all 全部，默认 all"
        }
      ],
      "showBench": true,
      "needsTime": false,
      "interactiveToggle": null,
      "camera": [
        0.8181818181818181,
        1.8392207792207793,
        1.7532467532467533
      ],
      "target": [
        0,
        1.0724,
        0
      ],
      "usedInCount": 0,
      "entry": "./index.js",
      "componentModule": "./component.js"
    }
  ]
};

export const EXPERIMENT_LOADERS = {
  "bio-leaf-structure": () => import("./experiments/biology/bio-leaf-structure/index.js"),
  "bio-leaf-starch": () => import("./experiments/biology/bio-leaf-starch/index.js"),
  "bio-breathing": () => import("./experiments/biology/bio-breathing/index.js"),
  "chem-oxygen": () => import("./experiments/chemistry/chem-oxygen/index.js"),
  "chem-iron-burn": () => import("./experiments/chemistry/chem-iron-burn/index.js"),
  "chem-electrolysis": () => import("./experiments/chemistry/chem-electrolysis/index.js"),
  "chem-dust": () => import("./experiments/chemistry/chem-dust/index.js"),
  "chem-reduction": () => import("./experiments/chemistry/chem-reduction/index.js"),
  "chem-golden-rain": () => import("./experiments/chemistry/chem-golden-rain/index.js"),
  "chem-elements": () => import("./experiments/chemistry/chem-elements/index.js"),
  "chem-snake": () => import("./experiments/chemistry/chem-snake/index.js"),
  "chem-air-oxygen": () => import("./experiments/chemistry/chem-air-oxygen/index.js"),
  "chem-fountain": () => import("./experiments/chemistry/chem-fountain/index.js"),
  "chem-water-smoke": () => import("./experiments/chemistry/chem-water-smoke/index.js"),
  "chem-co2": () => import("./experiments/chemistry/chem-co2/index.js"),
  "chem-copper-mass": () => import("./experiments/chemistry/chem-copper-mass/index.js"),
  "chem-extinguisher": () => import("./experiments/chemistry/chem-extinguisher/index.js"),
  "chem-atomic-structure": () => import("./experiments/chemistry/chem-atomic-structure/index.js"),
  "chem-equation-balance": () => import("./experiments/chemistry/chem-equation-balance/index.js"),
  "chem-wax-melting": () => import("./experiments/chemistry/chem-wax-melting/index.js"),
  "chem-lime-aging": () => import("./experiments/chemistry/chem-lime-aging/index.js"),
  "chem-iodine-sublimation": () => import("./experiments/chemistry/chem-iodine-sublimation/index.js"),
  "chem-peroxide-co2": () => import("./experiments/chemistry/chem-peroxide-co2/index.js"),
  "resistance-motion": () => import("./experiments/physics/resistance-motion/index.js"),
  "maxwell-wheel": () => import("./experiments/physics/maxwell-wheel/index.js"),
  "galileo-incline": () => import("./experiments/physics/galileo-incline/index.js"),
  "inertia-card": () => import("./experiments/physics/inertia-card/index.js"),
  "inertia-cart": () => import("./experiments/physics/inertia-cart/index.js"),
  "friction-measure": () => import("./experiments/physics/friction-measure/index.js"),
  "friction-board": () => import("./experiments/physics/friction-board/index.js"),
  "friction-stack": () => import("./experiments/physics/friction-stack/index.js"),
  "rolling-friction": () => import("./experiments/physics/rolling-friction/index.js"),
  "action-reaction": () => import("./experiments/physics/action-reaction/index.js"),
  "pulley-work": () => import("./experiments/physics/pulley-work/index.js"),
  "prism-pressure": () => import("./experiments/physics/prism-pressure/index.js"),
  "stacked-pressure": () => import("./experiments/physics/stacked-pressure/index.js"),
  "equal-force-cut": () => import("./experiments/physics/equal-force-cut/index.js"),
  "equal-pressure-cut": () => import("./experiments/physics/equal-pressure-cut/index.js"),
  "liquid-pressure-demo": () => import("./experiments/physics/liquid-pressure-demo/index.js"),
  "shaped-vessels": () => import("./experiments/physics/shaped-vessels/index.js"),
  "household-current": () => import("./experiments/physics/household-current/index.js"),
  "elastic-contact": () => import("./experiments/physics/elastic-contact/index.js"),
  "elastic-incline": () => import("./experiments/physics/elastic-incline/index.js"),
  "mirror-3d": () => import("./experiments/physics/mirror-3d/index.js"),
  "lever-equilibrium": () => import("./experiments/physics/lever-equilibrium/index.js"),
  "pulley-comparison": () => import("./experiments/physics/pulley-comparison/index.js"),
  "pulley-block": () => import("./experiments/physics/pulley-block/index.js"),
  "horizontal-fixed": () => import("./experiments/physics/horizontal-fixed/index.js"),
  "horizontal-moving": () => import("./experiments/physics/horizontal-moving/index.js"),
  "piston-pump": () => import("./experiments/physics/piston-pump/index.js"),
  "solenoid": () => import("./experiments/physics/solenoid/index.js"),
  "circuit": () => import("./experiments/physics/circuit/index.js"),
  "lamp-power": () => import("./experiments/physics/lamp-power/index.js"),
  "atmosphere": () => import("./experiments/physics/atmosphere/index.js"),
  "inclined-plane": () => import("./experiments/physics/inclined-plane/index.js"),
  "pulley-efficiency": () => import("./experiments/physics/pulley-efficiency/index.js"),
  "lifting-work": () => import("./experiments/physics/lifting-work/index.js"),
  "mirror": () => import("./experiments/physics/mirror/index.js"),
  "prism": () => import("./experiments/physics/prism/index.js"),
  "magnet": () => import("./experiments/physics/magnet/index.js"),
  "ammeter": () => import("./experiments/physics/ammeter/index.js"),
  "balance": () => import("./experiments/physics/balance/index.js"),
  "buoyancy": () => import("./experiments/physics/buoyancy/index.js"),
  "pulley": () => import("./experiments/physics/pulley/index.js"),
  "friction": () => import("./experiments/physics/friction/index.js"),
  "pressure": () => import("./experiments/physics/pressure/index.js"),
  "vessels": () => import("./experiments/physics/vessels/index.js"),
  "two-forces": () => import("./experiments/physics/two-forces/index.js"),
  "solid-pressure": () => import("./experiments/physics/solid-pressure/index.js"),
  "kinetic-energy": () => import("./experiments/physics/kinetic-energy/index.js"),
  "pendulum": () => import("./experiments/physics/pendulum/index.js"),
  "lever": () => import("./experiments/physics/lever/index.js"),
  "lens": () => import("./experiments/physics/lens/index.js"),
  "geo-contours": () => import("./experiments/geography/geo-contours/index.js"),
  "geo-rotation": () => import("./experiments/geography/geo-rotation/index.js"),
  "geo-seasons": () => import("./experiments/geography/geo-seasons/index.js"),
  "geo-graticule": () => import("./experiments/geography/geo-graticule/index.js"),
  "geo-plates": () => import("./experiments/geography/geo-plates/index.js"),
  "geo-erosion": () => import("./experiments/geography/geo-erosion/index.js"),
  "geo-ocean": () => import("./experiments/geography/geo-ocean/index.js"),
  "geo-fronts": () => import("./experiments/geography/geo-fronts/index.js"),
  "geo-breezes": () => import("./experiments/geography/geo-breezes/index.js"),
  "geo-folds-faults": () => import("./experiments/geography/geo-folds-faults/index.js"),
  "geo-global-circulation": () => import("./experiments/geography/geo-global-circulation/index.js"),
  "geo-alluvial-fan": () => import("./experiments/geography/geo-alluvial-fan/index.js"),
  "geo-groundwater": () => import("./experiments/geography/geo-groundwater/index.js"),
  "geo-ocean-currents": () => import("./experiments/geography/geo-ocean-currents/index.js"),
  "geo-moon-phases": () => import("./experiments/geography/geo-moon-phases/index.js"),
  "high-phys-ticker": () => import("./experiments/physics/high-phys-ticker/index.js"),
  "high-phys-hooke": () => import("./experiments/physics/high-phys-hooke/index.js"),
  "high-phys-newton": () => import("./experiments/physics/high-phys-newton/index.js"),
  "high-phys-energy": () => import("./experiments/physics/high-phys-energy/index.js"),
  "high-phys-projectile": () => import("./experiments/physics/high-phys-projectile/index.js"),
  "high-phys-resistivity": () => import("./experiments/physics/high-phys-resistivity/index.js"),
  "high-phys-emf": () => import("./experiments/physics/high-phys-emf/index.js"),
  "high-phys-induction": () => import("./experiments/physics/high-phys-induction/index.js"),
  "high-phys-momentum": () => import("./experiments/physics/high-phys-momentum/index.js"),
  "high-phys-interference": () => import("./experiments/physics/high-phys-interference/index.js"),
  "bio-plant-cell": () => import("./experiments/biology/bio-plant-cell/index.js"),
  "bio-animal-cell": () => import("./experiments/biology/bio-animal-cell/index.js"),
  "bio-seed": () => import("./experiments/biology/bio-seed/index.js"),
  "bio-flower": () => import("./experiments/biology/bio-flower/index.js"),
  "bio-root-tip": () => import("./experiments/biology/bio-root-tip/index.js"),
  "bio-heart": () => import("./experiments/biology/bio-heart/index.js"),
  "bio-kidney": () => import("./experiments/biology/bio-kidney/index.js"),
  "bio-eye": () => import("./experiments/biology/bio-eye/index.js"),
  "bio-ear": () => import("./experiments/biology/bio-ear/index.js"),
  "bio-joint": () => import("./experiments/biology/bio-joint/index.js"),
  "bio-prokaryote": () => import("./experiments/biology/bio-prokaryote/index.js"),
  "bio-membrane": () => import("./experiments/biology/bio-membrane/index.js"),
  "bio-mitosis": () => import("./experiments/biology/bio-mitosis/index.js"),
  "bio-meiosis": () => import("./experiments/biology/bio-meiosis/index.js"),
  "bio-dna-replication": () => import("./experiments/biology/bio-dna-replication/index.js"),
  "bio-protein": () => import("./experiments/biology/bio-protein/index.js"),
  "bio-plasmolysis": () => import("./experiments/biology/bio-plasmolysis/index.js"),
  "bio-pigments": () => import("./experiments/biology/bio-pigments/index.js"),
  "bio-pcr": () => import("./experiments/biology/bio-pcr/index.js"),
  "bio-red-cell": () => import("./experiments/biology/bio-red-cell/index.js"),
  "chem-hydrogen-peroxide": () => import("./experiments/chemistry/chem-hydrogen-peroxide/index.js"),
  "chem-oxygen-support": () => import("./experiments/chemistry/chem-oxygen-support/index.js"),
  "chem-water-hardness": () => import("./experiments/chemistry/chem-water-hardness/index.js"),
  "chem-simple-distillation": () => import("./experiments/chemistry/chem-simple-distillation/index.js"),
  "chem-distillation-apparatus": () => import("./experiments/chemistry/chem-distillation-apparatus/index.js"),
  "chem-co2-fountain": () => import("./experiments/chemistry/chem-co2-fountain/index.js"),
  "chem-carbon-sulfuric": () => import("./experiments/chemistry/chem-carbon-sulfuric/index.js"),
  "chem-barium-neutralization": () => import("./experiments/chemistry/chem-barium-neutralization/index.js"),
  "chem-hcl-fountain": () => import("./experiments/chemistry/chem-hcl-fountain/index.js"),
  "chem-zinc-fountain": () => import("./experiments/chemistry/chem-zinc-fountain/index.js"),
  "chem-naoh-aging": () => import("./experiments/chemistry/chem-naoh-aging/index.js"),
  "chem-sulfate-test": () => import("./experiments/chemistry/chem-sulfate-test/index.js"),
  "chem-ammonia-preparation": () => import("./experiments/chemistry/chem-ammonia-preparation/index.js"),
  "chem-alcohol-flame": () => import("./experiments/chemistry/chem-alcohol-flame/index.js"),
  "chem-sulfuric-dilution": () => import("./experiments/chemistry/chem-sulfuric-dilution/index.js"),
  "chem-charcoal-burning": () => import("./experiments/chemistry/chem-charcoal-burning/index.js"),
  "chem-gold-foil": () => import("./experiments/chemistry/chem-gold-foil/index.js"),
  "chem-airtightness": () => import("./experiments/chemistry/chem-airtightness/index.js"),
  "chem-co2-funnel": () => import("./experiments/chemistry/chem-co2-funnel/index.js"),
  "chem-hydrogen-water": () => import("./experiments/chemistry/chem-hydrogen-water/index.js"),
  "chem-chlorate-oxygen": () => import("./experiments/chemistry/chem-chlorate-oxygen/index.js"),
  "chem-candle-observation": () => import("./experiments/chemistry/chem-candle-observation/index.js"),
  "chem-acid-base-salt": () => import("./experiments/chemistry/chem-acid-base-salt/index.js"),
  "chem-metal-activity": () => import("./experiments/chemistry/chem-metal-activity/index.js"),
  "chem-sulfur-burning": () => import("./experiments/chemistry/chem-sulfur-burning/index.js"),
};

export async function loadExperiment(sceneId) {
  const loader = EXPERIMENT_LOADERS[sceneId];
  if (!loader) throw new Error("Unknown experiment component: " + sceneId);
  return loader();
}

export async function mountById(sceneId, container, options = {}) {
  const mod = await loadExperiment(sceneId);
  return mod.mount(container, options);
}

export function listExperiments(filter = {}) {
  return catalog.experiments.filter((item) => {
    if (filter.subject && item.subject !== filter.subject) return false;
    if (filter.stage && item.stage !== filter.stage) return false;
    if (filter.apparatus && !item.sharedApparatus.includes(filter.apparatus)) return false;
    return true;
  });
}

export {
  apparatus,
  APPARATUS_LOADERS,
  loadApparatus,
  mountApparatusById,
  listApparatus,
  Viewport3D,
  mountExperiment,
  mountApparatus,
  ensureWorkspaceStyles,
  React,
  createRoot,
};
