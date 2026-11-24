import { mountExperiment, Viewport3D } from "../../../_shared/runtime.js";
import { experimentConfig } from "./model.js";
import { Scene } from "./scene.js";

export const manifest = {
  "id": "geo-global-circulation",
  "sceneId": "geo-global-circulation",
  "title": "三圈环流与气压带、风带",
  "subject": "geography",
  "subjectZh": "地理",
  "stage": "high",
  "stageZh": "高中",
  "topic": "大气运动",
  "access": "guest",
  "summary": "",
  "model": "大气观测舱 · 球面风带与子午剖面",
  "goal": "沿纬度查找环流圈、气压带和近地面风向，在地球与子午剖面上对应起来。",
  "camera": [
    0.6,
    5.15,
    12.15
  ],
  "target": [
    0.02,
    2.47,
    0
  ],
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
  "presets": [
    {
      "label": "北半球信风",
      "values": {
        "latitude": 16
      }
    },
    {
      "label": "副热带高压",
      "values": {
        "latitude": 30
      }
    },
    {
      "label": "南半球西风",
      "values": {
        "latitude": -44
      }
    },
    {
      "label": "副极地低压",
      "values": {
        "latitude": 60
      }
    }
  ],
  "headers": [
    "纬度",
    "环流区",
    "气压带位置",
    "近地面风"
  ],
  "hasSimulation": false,
  "environment": null,
  "sharedApparatus": [
    "LabelBadge",
    "Polyline3D",
    "WindFlowArrows"
  ],
  "assets": [],
  "entry": "./index.js",
  "sceneModule": "./scene.js",
  "modelModule": "./model.js",
  "sourceOrigin": "recovered/src/lab-workspace-Cy8SAFjC.js#L16959"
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
