import { mountExperiment, Viewport3D } from "../../../_shared/runtime.js";
import { experimentConfig } from "./model.js";
import { Scene } from "./scene.js";

export const manifest = {
  "id": "geo-groundwater",
  "sceneId": "geo-groundwater",
  "title": "水循环与地下水",
  "subject": "geography",
  "subjectZh": "地理",
  "stage": "high",
  "stageZh": "高中",
  "topic": "水循环",
  "access": "guest",
  "summary": "",
  "model": "流域剖面台 · 降雨、下渗与地下水补给",
  "goal": "追踪降雨分成地表径流和地下补给的路径，在相同降雨进程下比较入渗条件。",
  "camera": [
    2.06,
    5.61,
    12.26
  ],
  "target": [
    0.08,
    1.52,
    0
  ],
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
  "presets": [
    {
      "label": "降雨前",
      "values": {
        "progress": 0
      }
    },
    {
      "label": "易入渗对照",
      "values": {
        "progress": 90,
        "soil": 0
      }
    },
    {
      "label": "难入渗对照",
      "values": {
        "progress": 90,
        "soil": 1
      }
    }
  ],
  "headers": [
    "降雨进程",
    "地表条件",
    "水位变化"
  ],
  "hasSimulation": false,
  "environment": null,
  "sharedApparatus": [
    "LabelBadge",
    "Polyline3D",
    "TerrainBlock",
    "LandformTerrainMesh"
  ],
  "assets": [],
  "entry": "./index.js",
  "sceneModule": "./scene.js",
  "modelModule": "./model.js",
  "sourceOrigin": "recovered/src/lab-workspace-Cy8SAFjC.js#L17118"
};

export const experiment = {
  ...experimentConfig,
  Scene,
};

export function mount(container, options = {}) {
  return mountExperiment(experiment, container, options);
}

export { Scene, Viewport3D };
export default experiment;
