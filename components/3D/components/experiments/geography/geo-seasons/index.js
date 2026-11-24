import { mountExperiment, Viewport3D } from "../../../_shared/runtime.js";
import { experimentConfig } from "./model.js";
import { Scene } from "./scene.js";

export const manifest = {
  "id": "geo-seasons",
  "sceneId": "geo-seasons",
  "title": "地球公转与四季",
  "subject": "geography",
  "subjectZh": "地理",
  "stage": "junior",
  "stageZh": "初中",
  "topic": "地球的运动",
  "access": "guest",
  "summary": "",
  "model": "日地系统 · 公转与南北半球对照",
  "goal": "改变日期，比较南北半球相同纬度的昼长和正午太阳高度。",
  "camera": [
    0.15,
    8.75,
    11.9
  ],
  "target": [
    -0.19,
    2.02,
    0
  ],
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
  "presets": [
    {
      "label": "春分附近",
      "values": {
        "day": 81
      }
    },
    {
      "label": "夏至附近",
      "values": {
        "day": 172
      }
    },
    {
      "label": "冬至附近",
      "values": {
        "day": 354
      }
    },
    {
      "label": "北极附近",
      "values": {
        "day": 172,
        "lat": 80
      }
    }
  ],
  "headers": [
    "日期",
    "纬度绝对值/°",
    "直射纬度/°",
    "北半球昼长/h",
    "南半球昼长/h"
  ],
  "hasSimulation": false,
  "environment": null,
  "sharedApparatus": [
    "LabelBadge",
    "ArrowVector",
    "EarthGlobe",
    "SunSphere"
  ],
  "assets": [],
  "entry": "./index.js",
  "sceneModule": "./scene.js",
  "modelModule": "./model.js",
  "sourceOrigin": "recovered/src/lab-workspace-Cy8SAFjC.js#L13694"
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
