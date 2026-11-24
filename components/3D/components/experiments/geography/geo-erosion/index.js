import { mountExperiment, Viewport3D } from "../../../_shared/runtime.js";
import { experimentConfig } from "./model.js";
import { Scene } from "./scene.js";

export const manifest = {
  "id": "geo-erosion",
  "sceneId": "geo-erosion",
  "title": "植被覆盖与水土流失",
  "subject": "geography",
  "subjectZh": "地理",
  "stage": "junior",
  "stageZh": "初中",
  "topic": "地理实践",
  "access": "guest",
  "summary": "",
  "model": "双样地降雨实验 · 植被与水土流失",
  "goal": "保持两块坡地的坡度与降雨相同，只改变右侧植被覆盖，比较径流与泥沙。",
  "camera": [
    2.15,
    5.77,
    11.65
  ],
  "target": [
    0,
    1.35,
    0
  ],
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
  "presets": [
    {
      "label": "裸土和植被",
      "values": {
        "cover": 75
      }
    },
    {
      "label": "双裸土对照",
      "values": {
        "cover": 0
      }
    },
    {
      "label": "暴雨陡坡",
      "values": {
        "rain": 3,
        "slope": 32,
        "cover": 75
      }
    }
  ],
  "headers": [
    "降雨强度等级",
    "坡度/°",
    "右侧覆盖率/%",
    "现象"
  ],
  "hasSimulation": false,
  "environment": null,
  "sharedApparatus": [
    "LabelBadge",
    "CylinderRod",
    "TerrainBlock"
  ],
  "assets": [],
  "entry": "./index.js",
  "sceneModule": "./scene.js",
  "modelModule": "./model.js",
  "sourceOrigin": "recovered/src/lab-workspace-Cy8SAFjC.js#L13819"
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
