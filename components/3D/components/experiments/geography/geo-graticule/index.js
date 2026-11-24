import { mountExperiment, Viewport3D } from "../../../_shared/runtime.js";
import { experimentConfig } from "./model.js";
import { Scene } from "./scene.js";

export const manifest = {
  "id": "geo-graticule",
  "sceneId": "geo-graticule",
  "title": "地球仪与经纬网定位",
  "subject": "geography",
  "subjectZh": "地理",
  "stage": "junior",
  "stageZh": "初中",
  "topic": "地理工具",
  "access": "guest",
  "summary": "",
  "model": "数字地球仪 · 球面坐标与平面地图",
  "goal": "在球面和地图上定位同一个点，理解纬度、经度与半球的关系。",
  "camera": [
    0.72,
    4.5,
    9.5
  ],
  "target": [
    0.08,
    2.74,
    0
  ],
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
  "presets": [
    {
      "label": "北京",
      "values": {
        "lat": 39.9,
        "lon": 116.4
      }
    },
    {
      "label": "零度交点",
      "values": {
        "lat": 0,
        "lon": 0
      }
    },
    {
      "label": "悉尼",
      "values": {
        "lat": -33.9,
        "lon": 151.2
      }
    }
  ],
  "headers": [
    "纬度/°",
    "经度/°",
    "坐标"
  ],
  "hasSimulation": false,
  "environment": null,
  "sharedApparatus": [
    "LabelBadge",
    "ArrowVector",
    "EarthGlobe",
    "GraticuleGlobe",
    "GeoPinMarker"
  ],
  "assets": [],
  "entry": "./index.js",
  "sceneModule": "./scene.js",
  "modelModule": "./model.js",
  "sourceOrigin": "recovered/src/lab-workspace-Cy8SAFjC.js#L13747"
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
