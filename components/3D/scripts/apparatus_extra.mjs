/**
 * apparatus_extra.mjs — 课标常规器材补齐包（三轮共 181 件，全部手写 Three.js 几何；
 * 第三轮 2026-11 按课标缺口调研扩容 57 件：物理 6 + 化学 11 + 生物 15 + 地理 25）
 *
 * 与 `apparatus_catalog.mjs` 里的 162 件「从原站场景抽离」的器材不同，本文件声明的是
 * 原站没有、但初高中实验台必备的常规仪器：电阻箱、多用电表、游标卡尺、秒表、光电门、
 * 漏斗、试管、显微镜、三球仪……
 *
 * 组件源码不写在这个文件里，而是按学科放在 `apparatus_src/<category>.js`，用
 * `/* @component <id> *\/` 分段；这里负责：
 *   1. 读源码并按标记切段；
 *   2. 从组件函数签名反解 `defaults` 与 `propsSchema`（保证文档与代码不脱节）；
 *   3. 补齐中文名、描述、分类、机位等元数据。
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const SRC_DIR = path.join(HERE, "apparatus_src");

const CATEGORY_FILES = [
  { category: "electricity", discipline: "physics", file: "electricity.js", camera: [2.0, 2.1, 3.6], target: [0, 0.4, 0] },
  { category: "mechanics", discipline: "physics", file: "mechanics.js", camera: [2.3, 2.1, 3.8], target: [0, 0.45, 0] },
  { category: "optics", discipline: "physics", file: "optics.js", camera: [2.0, 2.2, 3.8], target: [0, 0.5, 0] },
  { category: "chemistry", discipline: "chemistry", file: "chemistry.js", camera: [1.8, 1.9, 3.2], target: [0, 0.35, 0] },
  { category: "biology", discipline: "biology", file: "biology.js", camera: [1.7, 1.8, 3.0], target: [0, 0.4, 0], environment: "biological" },
  { category: "geography", discipline: "geography", file: "geography.js", camera: [2.6, 2.4, 4.4], target: [0, 0.45, 0], showBench: false, environment: "geography" },
  // 第二轮按课标清单补齐：物理 26 件 + 化学 18 件
  { category: "electricity", discipline: "physics", file: "electricity_more.js" },
  { category: "mechanics", discipline: "physics", file: "mechanics_more.js" },
  { category: "optics", discipline: "physics", file: "optics_more.js" },
  { category: "chemistry", discipline: "chemistry", file: "chemistry_more.js" },
  // 第三轮课标缺口扩容：物理 6 + 化学 11 + 生物 15 + 地理 25 = 57 件（expansion_* 一件一文件）
  { category: "electricity", discipline: "physics", file: "expansion_wimshurst-machine.js" },
  { category: "electricity", discipline: "physics", file: "expansion_geiger-counter.js" },
  { category: "electricity", discipline: "physics", file: "expansion_data-logger.js" },
  { category: "mechanics", discipline: "physics", file: "expansion_resonance-pendulum.js" },
  { category: "mechanics", discipline: "physics", file: "expansion_barometer.js" },
  { category: "optics", discipline: "physics", file: "expansion_photoelectric-effect-demo.js" },
  { category: "chemistry", discipline: "chemistry", file: "expansion_filter-paper.js" },
  { category: "chemistry", discipline: "chemistry", file: "expansion_delivery-adapter.js" },
  { category: "chemistry", discipline: "chemistry", file: "expansion_rubber-tubing.js" },
  { category: "chemistry", discipline: "chemistry", file: "expansion_pinch-clamp.js" },
  { category: "chemistry", discipline: "chemistry", file: "expansion_platinum-wire.js" },
  { category: "chemistry", discipline: "chemistry", file: "expansion_safety-goggles.js" },
  { category: "chemistry", discipline: "chemistry", file: "expansion_lab-coat.js" },
  { category: "chemistry", discipline: "chemistry", file: "expansion_protective-gloves.js" },
  { category: "chemistry", discipline: "chemistry", file: "expansion_eyewash-station.js" },
  { category: "chemistry", discipline: "chemistry", file: "expansion_fire-extinguisher.js" },
  { category: "chemistry", discipline: "chemistry", file: "expansion_first-aid-kit.js" },
  { category: "biology", discipline: "biology", file: "expansion_photosynthesis-demo.js", environment: "biological" },
  { category: "biology", discipline: "biology", file: "expansion_transpiration-demo.js", environment: "biological" },
  { category: "biology", discipline: "biology", file: "expansion_inoculating-loop.js", environment: "biological" },
  { category: "biology", discipline: "biology", file: "expansion_autoclave.js", environment: "biological" },
  { category: "biology", discipline: "biology", file: "expansion_laminar-flow-cabinet.js", environment: "biological" },
  { category: "biology", discipline: "biology", file: "expansion_ecosystem-bottle.js", environment: "biological" },
  { category: "biology", discipline: "biology", file: "expansion_quadrat-frame.js", environment: "biological" },
  { category: "biology", discipline: "biology", file: "expansion_segregation-ratio-kit.js", environment: "biological" },
  { category: "biology", discipline: "biology", file: "expansion_bio-skeleton-model.js", environment: "biological" },
  { category: "biology", discipline: "biology", file: "expansion_bio-torso-model.js", environment: "biological" },
  { category: "biology", discipline: "biology", file: "expansion_bio-seed-model.js", environment: "biological" },
  { category: "biology", discipline: "biology", file: "expansion_bio-virus-model.js", environment: "biological" },
  { category: "biology", discipline: "biology", file: "expansion_bio-prepared-slides.js", environment: "biological" },
  { category: "biology", discipline: "biology", file: "expansion_insect-life-specimen.js", environment: "biological" },
  { category: "biology", discipline: "biology", file: "expansion_vertebrate-skeleton-specimen.js", environment: "biological" },
  { category: "geography", discipline: "geography", file: "expansion_sundial.js", environment: "geography" },
  { category: "geography", discipline: "geography", file: "expansion_planisphere.js", environment: "geography" },
  { category: "geography", discipline: "geography", file: "expansion_digital-globe.js", environment: "geography" },
  { category: "geography", discipline: "geography", file: "expansion_stevenson-screen.js", environment: "geography" },
  { category: "geography", discipline: "geography", file: "expansion_wet-dry-bulb-thermometer.js", environment: "geography" },
  { category: "geography", discipline: "geography", file: "expansion_rain-gauge.js", environment: "geography" },
  { category: "geography", discipline: "geography", file: "expansion_anemometer.js", environment: "geography" },
  { category: "geography", discipline: "geography", file: "expansion_weather-station.js", environment: "geography" },
  { category: "geography", discipline: "geography", file: "expansion_earthquake-demo-model.js", environment: "geography" },
  { category: "geography", discipline: "geography", file: "expansion_fluvial-landform-model.js", environment: "geography" },
  { category: "geography", discipline: "geography", file: "expansion_karst-landform-model.js", environment: "geography" },
  { category: "geography", discipline: "geography", file: "expansion_aeolian-landform-model.js", environment: "geography" },
  { category: "geography", discipline: "geography", file: "expansion_glacial-landform-model.js", environment: "geography" },
  { category: "geography", discipline: "geography", file: "expansion_five-landform-model.js", environment: "geography" },
  { category: "geography", discipline: "geography", file: "expansion_earth-interior-model.js", environment: "geography" },
  { category: "geography", discipline: "geography", file: "expansion_rock-mineral-specimens.js", environment: "geography" },
  { category: "geography", discipline: "geography", file: "expansion_fossil-specimens.js", environment: "geography" },
  { category: "geography", discipline: "geography", file: "expansion_soil-specimens.js", environment: "geography" },
  { category: "geography", discipline: "geography", file: "expansion_geological-compass.js", environment: "geography" },
  { category: "geography", discipline: "geography", file: "expansion_geological-hammer.js", environment: "geography" },
  { category: "geography", discipline: "geography", file: "expansion_china-relief-map.js", environment: "geography" },
  { category: "geography", discipline: "geography", file: "expansion_world-relief-map.js", environment: "geography" },
  { category: "geography", discipline: "geography", file: "expansion_soil-sampling-kit.js", environment: "geography" },
  { category: "geography", discipline: "geography", file: "expansion_handheld-gps.js", environment: "geography" },
  { category: "geography", discipline: "geography", file: "expansion_gis-teaching-system.js", environment: "geography" },
];

/**
 * 每件器材的近似外廓 [宽, 高]（米，含底座），用于自动算相机距离。
 * 数值按组件源码里的几何取值估，不追求毫米级；目的是让单件挂载时铺满取景框。
 */
const FRAME = {
  "resistance-box": [1.02, 0.3],
  multimeter: [0.66, 0.95],
  "dry-cell": [0.34, 0.56],
  "battery-holder": [0.7, 0.35],
  electromagnet: [0.6, 0.86],
  "horseshoe-magnet": [0.64, 0.42],
  "electric-motor": [0.8, 0.62],
  "hand-generator": [0.9, 0.66],
  "electric-bell": [0.6, 0.56],
  "watt-hour-meter": [0.72, 0.66],
  "fuse-holder": [0.5, 0.26],
  "test-pencil": [0.12, 0.78],
  "led-diode": [0.2, 0.3],
  "parallel-plate-capacitor": [0.9, 0.5],
  "magnetic-field-board": [1.0, 0.24],
  "dpdt-switch": [0.44, 0.3],
  galvanometer: [0.62, 0.5],

  "vernier-caliper": [1.75, 0.3],
  stopwatch: [0.5, 0.16],
  photogate: [0.5, 0.74],
  "spark-timer": [1.3, 0.36],
  hydrometer: [0.4, 0.95],
  "measuring-cup": [0.65, 0.5],
  "plumb-bob": [0.52, 1.0],
  "air-track": [1.95, 0.55],
  "spring-oscillator": [0.55, 1.2],
  "spring-body": [0.45, 1.1],
  "iron-clamp": [0.35, 0.65],
  "pointer": [0.35, 0.42],
  "tuning-fork": [0.45, 0.86],
  "newton-tube": [1.24, 0.6],
  "communicating-vessels": [0.9, 0.82],
  "u-tube-manometer": [0.6, 0.76],
  "force-sensor": [0.26, 0.46],

  "concave-lens": [0.86, 0.86],
  "concave-mirror": [0.7, 0.86],
  "convex-mirror": [0.7, 0.86],
  "glass-block": [1.3, 0.4],
  "semicircular-glass": [1.25, 0.3],
  "color-filter": [0.46, 0.8],
  "polarizer-pair": [1.1, 0.76],
  "optical-microscope": [0.66, 0.9],
  telescope: [0.62, 1.4],
  "pinhole-camera": [1.25, 0.42],
  "diffraction-grating": [0.56, 0.86],

  "test-tube": [0.12, 0.38],
  "test-tube-rack": [0.62, 0.34],
  funnel: [0.5, 0.5],
  "thistle-funnel": [0.42, 0.46],
  "separatory-funnel": [0.46, 0.86],
  "evaporating-dish": [0.72, 0.2],
  crucible: [0.48, 0.32],
  "crucible-tongs": [0.62, 0.36],
  "glass-rod": [0.76, 0.06],
  spatula: [0.62, 0.06],
  "mortar-pestle": [0.56, 0.52],
  "watch-glass": [0.46, 0.12],
  "petri-dish": [0.44, 0.12],
  "volumetric-flask": [0.36, 0.66],
  burette: [0.42, 1.0],
  pipette: [0.12, 0.56],
  "wash-bottle": [0.32, 0.52],
  "gas-washing-bottle": [0.3, 0.46],
  "drying-tube": [0.96, 0.46],
  "u-tube": [0.3, 0.6],
  tripod: [0.62, 0.5],
  "clay-triangle": [0.38, 0.08],
  "combustion-spoon": [0.62, 0.16],
  "ph-meter": [0.5, 0.56],

  "stereo-microscope": [0.46, 0.86],
  "glass-slide": [0.78, 0.06],
  "dissecting-tray": [0.64, 0.1],
  "dissecting-kit": [0.72, 0.1],
  magnifier: [0.42, 0.42],
  hemocytometer: [0.8, 0.3],
  "water-bath": [0.66, 0.46],
  incubator: [0.66, 0.76],

  "sun-earth-moon": [1.0, 0.96],
  "solar-system": [2.9, 0.66],
  "water-cycle": [1.32, 0.96],
  volcano: [1.32, 0.96],
  seismograph: [0.8, 0.96],
  "celestial-globe": [1.0, 1.0],
};

/** 由外廓估算相机：距离按 fov 42° 的竖直可视高度 0.77·d 反推，留 10% 余量。
 *  运行时最近距离已放宽到 1.2 m，小器材可以真正贴近看；宽/高只取其一大者定距离。
 *  注意 y 要加 0.75：单件挂载器把器材放在「台面高 0.75」的组里，camera/target 是世界坐标。 */
const BENCH_Y = 0.75;
function frameToCamera(frame) {
  const [w, h] = frame;
  const dist = Math.max(1.35, (Math.max(w, h * 1.15) / 0.77) * 1.5);
  return {
    scale: 1,
    camera: [dist * 0.42, BENCH_Y + h * 0.5 + dist * 0.4, dist * 0.9],
    target: [0, BENCH_Y + h * 0.52, 0],
  };
}

const META = {
  "resistance-box": {
    zhName: "电阻箱",
    description: "四旋钮十进式电阻箱（0~9999 Ω），四个旋钮指针随读数联动的标准课标器材",
    props: { value: "电阻值 (Ω)，按四位十进拆到四个旋钮", terminals: "是否显示红黑接线柱" },
  },
  multimeter: {
    zhName: "指针式多用电表",
    description: "带弧形刻度盘、量程选择旋钮与红黑表笔的指针式多用电表",
    props: { value: "表盘示数", range: "所选量程满偏值", mode: "挡位标签（DCV/ACV/DCA/Ω）" },
  },
  "dry-cell": {
    zhName: "干电池",
    description: "1.5 V 锌锰干电池（金属帽、正极凸起与红色包皮）",
    props: { voltage: "标称电压 (V)", showLabel: "是否显示白色标签环" },
  },
  "battery-holder": {
    zhName: "电池盒",
    description: "可装 1~4 节干电池的串联电池盒，带弹簧负极与接线柱",
    props: { cells: "装入的干电池节数 (1~4)" },
  },
  electromagnet: {
    zhName: "电磁铁",
    description: "U 形铁芯、双线圈、衔铁与挂钩组成的电磁铁，可演示匝数对磁力的影响",
    props: { turns: "单个线圈匝数（影响绕线密度）", powered: "是否通电" },
  },
  "horseshoe-magnet": {
    zhName: "蹄形磁铁",
    description: "红蓝双极蹄形磁铁（弧形铁氧体磁体）",
    props: { polarity: "1 表示红极在左，-1 表示翻转", showLabels: "是否显示极名片" },
  },
  "electric-motor": {
    zhName: "电动机原理模型",
    description: "磁极、线圈转子、换向器与电刷组成的直流电动机原理模型",
    props: { running: "是否通电转动", speed: "转速倍率" },
  },
  "hand-generator": {
    zhName: "手摇发电机",
    description: "手轮、皮带传动、机身与小灯泡组成的手摇发电机",
    props: { running: "是否发电（点亮小灯泡）", crank: "手轮转角 (rad)" },
  },
  "electric-bell": {
    zhName: "电铃",
    description: "电磁铁、衔铁、小锤与铃碗组成的直流电铃",
    props: { ringing: "是否通电振铃" },
  },
  "watt-hour-meter": {
    zhName: "电能表",
    description: "带透明罩、铝转盘与四位计数窗的家用电能表",
    props: { reading: "计数窗读数 (kW·h)", spinning: "转盘是否转动" },
  },
  "fuse-holder": {
    zhName: "保险丝座",
    description: "玻璃管熔丝与两端黄铜夹片的保险丝座，可切换熔断状态",
    props: { blown: "是否熔断（熔丝断开并留黑点）" },
  },
  "test-pencil": {
    zhName: "试电笔",
    description: "金属笔尖、氖管、限流电阻、弹簧与笔尾金属体组成的试电笔",
    props: { glowing: "氖管是否发光" },
  },
  "led-diode": {
    zhName: "发光二极管",
    description: "透明封装发光二极管（长短脚区分正负），可切换发光颜色",
    props: { lit: "是否发光", color: "封装与发光颜色" },
  },
  "parallel-plate-capacitor": {
    zhName: "平行板电容器",
    description: "间距可调的平行板电容器，附刻度导轨与接线柱",
    props: { gap: "两板间距 (m)", voltage: "是否加电压（板间显示电场）" },
  },
  "magnetic-field-board": {
    zhName: "磁场显示板",
    description: "白色面板上以铁屑微粒呈现条形/蹄形磁铁磁场分布",
    props: { pattern: "'bar' 条形磁铁 / 'horseshoe' 蹄形磁铁", showFilings: "是否显示铁屑" },
  },
  "dpdt-switch": {
    zhName: "单刀双掷开关",
    description: "三接线柱单刀双掷开关，刀片可左右切换",
    props: { position: "0 掷向左、1 居中、2 掷向右" },
  },
  galvanometer: {
    zhName: "灵敏电流计",
    description: "零位居中的灵敏电流计，用于电磁感应与微小电流演示",
    props: { value: "示数（-1~1，正负表示偏转方向）" },
  },

  "vernier-caliper": {
    zhName: "游标卡尺",
    description: "主尺、游标、内外量爪与深度尺组成的 0.1 mm 游标卡尺",
    props: { reading: "读数 (mm)，驱动游标尺整体平移" },
  },
  stopwatch: {
    zhName: "机械秒表",
    description: "表盘、大秒针、小分针与表冠组成的机械秒表",
    props: { seconds: "读数 (s)，同时驱动大秒针与小分针" },
  },
  photogate: {
    zhName: "光电门",
    description: "U 形光电门（红外发射/接收对管）、立柱与底座",
    props: { blocked: "是否遮光（指示灯由绿转红）" },
  },
  "spark-timer": {
    zhName: "电火花计时器",
    description: "电火花计时器、纸带与放电针组成的打点记录装置",
    props: { dots: "纸带上的打点个数 (1~14)" },
  },
  hydrometer: {
    zhName: "密度计",
    description: "玻璃浮子、铅粒与刻度杆组成的液体密度计",
    props: { density: "被测液体密度 (g/cm³)，决定浸入深度" },
  },
  "measuring-cup": {
    zhName: "量杯",
    description: "带刻度与把手的锥形量杯，可设置液面高度",
    props: { fill: "液面高度比例 (0~1)" },
  },
  "plumb-bob": {
    zhName: "重垂线",
    description: "支架、细线与锥形铅锤组成的重垂线",
    props: { angle: "摆线偏角 (rad)" },
  },
  "air-track": {
    zhName: "气垫导轨",
    description: "带气孔的铝型材导轨、滑块与调平支脚",
    props: { tilt: "导轨倾角 (rad)", gliderAt: "滑块位置 (-0.9~0.9)" },
  },
  "spring-oscillator": {
    zhName: "弹簧振子",
    description: "立柱支架、螺旋弹簧与配重球组成的弹簧振子",
    props: { stretch: "弹簧伸长量 (0~1)" },
  },
  "spring-body": {
    zhName: "弹簧本体",
    description: "只包含螺旋弹簧本体，不含铁架台、固定夹和配重球",
    props: { stretch: "弹簧伸长量", radius: "线圈半径", coils: "有效线圈数" },
  },
  "iron-clamp": {
    zhName: "铁夹",
    description: "用于铁架台横杆固定弹簧或刻度尺的独立铁夹",
    props: {},
  },
  pointer: {
    zhName: "实验指针",
    description: "固定在弹簧下端并指向刻度尺的水平红色指针",
    props: {},
  },
  "tuning-fork": {
    zhName: "音叉",
    description: "带共鸣箱的钢质音叉",
    props: { ringing: "是否振动（叉股张开并显示声波环）" },
  },
  "newton-tube": {
    zhName: "牛顿管",
    description: "可抽真空的玻璃管，内装羽毛与金属片对比下落",
    props: { vacuum: "是否抽成真空", inverted: "是否倒置（物体位于管口）" },
  },
  "communicating-vessels": {
    zhName: "连通器",
    description: "三种不同形状管体底部连通的连通器，液面自动齐平",
    props: { level: "液面高度比例 (0.05~0.9)" },
  },
  "u-tube-manometer": {
    zhName: "U 形压强计",
    description: "带刻度板的 U 形玻璃管压强计，两侧液柱高度差可调",
    props: { delta: "两侧液柱高度差 (m)" },
  },
  "force-sensor": {
    zhName: "数字力传感器",
    description: "带液晶显示与挂钩的数字测力传感器",
    props: { value: "显示读数 (N)" },
  },

  "concave-lens": {
    zhName: "凹透镜",
    description: "双凹玻璃透镜与黄铜镜架",
    props: { focal: "焦距 (m)，负值表示发散", showHolder: "是否显示镜架与底座" },
  },
  "concave-mirror": {
    zhName: "凹面镜",
    description: "球面凹面反射镜与支架",
    props: { curvature: "球面曲率半径 (m)" },
  },
  "convex-mirror": {
    zhName: "凸面镜",
    description: "球面凸面反射镜与支架",
    props: { curvature: "球面曲率半径 (m)" },
  },
  "glass-block": {
    zhName: "玻璃砖",
    description: "长方形光学玻璃砖，可显示入射与折射光线",
    props: { ior: "折射率", beam: "是否显示光线" },
  },
  "semicircular-glass": {
    zhName: "半圆玻璃砖",
    description: "带量角器底盘的半圆玻璃砖，用于测折射率",
    props: { angle: "入射角 (rad)" },
  },
  "color-filter": {
    zhName: "滤光片",
    description: "带框单色滤光片（红/绿/蓝可换）",
    props: { color: "滤光片颜色", showHolder: "是否显示支架" },
  },
  "polarizer-pair": {
    zhName: "偏振片组",
    description: "两片可相对旋转的偏振片与刻度盘",
    props: { angle: "第二片相对第一片的转角 (rad)" },
  },
  "optical-microscope": {
    zhName: "单目显微镜",
    description: "镜座、镜臂、载物台、物镜转换器、目镜与反光镜组成的显微镜",
    props: { focus: "调焦位置 (0~1)", magnification: "物镜倍率（≥40 显示油镜标）" },
  },
  telescope: {
    zhName: "天文望远镜",
    description: "三脚架、镜筒、目镜与寻星镜组成的折射望远镜",
    props: { tilt: "镜筒俯仰角 (rad)" },
  },
  "pinhole-camera": {
    zhName: "小孔成像装置",
    description: "暗箱、小孔板、半透明屏与烛焰组成的小孔成像装置",
    props: { holeSize: "小孔半径 (m)", distance: "小孔到屏的距离 (m)" },
  },
  "diffraction-grating": {
    zhName: "衍射光栅",
    description: "带框光栅片（刻线密度可调）与支架",
    props: { linesPerMm: "每毫米刻线数" },
  },

  "test-tube": {
    zhName: "试管",
    description: "圆底卷口试管，可设置液面与液体颜色",
    props: { size: "试管尺寸倍率", fill: "液面高度比例", color: "液体颜色" },
  },
  "test-tube-rack": {
    zhName: "试管架",
    description: "木质试管架与成排试管",
    props: { tubes: "试管数量 (1~6)" },
  },
  funnel: {
    zhName: "普通漏斗",
    description: "60° 锥角玻璃漏斗",
    props: { radius: "漏斗口半径 (m)" },
  },
  "thistle-funnel": {
    zhName: "长颈漏斗",
    description: "带球形长颈的玻璃漏斗",
    props: { length: "长颈长度 (m)" },
  },
  "separatory-funnel": {
    zhName: "分液漏斗",
    description: "梨形分液漏斗，含活塞、顶塞与双层液体",
    props: { layer: "下层液体体积比例" },
  },
  "evaporating-dish": {
    zhName: "蒸发皿",
    description: "带嘴瓷蒸发皿，可设置液面",
    props: { fill: "液面高度比例" },
  },
  crucible: {
    zhName: "坩埚",
    description: "带盖瓷坩埚",
    props: { covered: "是否加盖" },
  },
  "crucible-tongs": {
    zhName: "坩埚钳",
    description: "长柄弯爪坩埚钳",
    props: { open: "钳口张开量 (rad)" },
  },
  "glass-rod": {
    zhName: "玻璃棒",
    description: "圆头玻璃搅拌棒",
    props: { length: "棒长 (m)" },
  },
  spatula: {
    zhName: "药匙",
    description: "一端匙一端铲的不锈钢药匙",
  },
  "mortar-pestle": {
    zhName: "研钵",
    description: "陶瓷研钵与研杵",
    props: { grind: "研磨位置 (0~1)" },
  },
  "watch-glass": {
    zhName: "表面皿",
    description: "浅凹形玻璃表面皿",
    props: { radius: "表面皿半径 (m)" },
  },
  "petri-dish": {
    zhName: "培养皿",
    description: "玻璃培养皿（含皿盖与培养基）",
    props: { covered: "是否盖皿盖", fill: "培养基厚度比例" },
  },
  "volumetric-flask": {
    zhName: "容量瓶",
    description: "带刻度线与磨口塞的容量瓶",
    props: { volume: "规格 (mL)", fill: "液面高度比例" },
  },
  burette: {
    zhName: "酸式滴定管",
    description: "带刻度、活塞与尖嘴的酸式滴定管（含滴定管夹）",
    props: { reading: "液面读数 (mL)" },
  },
  pipette: {
    zhName: "移液管",
    description: "胖肚移液管，带刻度线",
    props: { volume: "规格 (mL)" },
  },
  "wash-bottle": {
    zhName: "洗瓶",
    description: "塑料洗瓶（瓶身、弯管与喷嘴）",
    props: { fill: "液面高度比例", squeeze: "是否挤出水滴" },
  },
  "gas-washing-bottle": {
    zhName: "洗气瓶",
    description: "双孔塞洗气瓶，长进短出",
    props: { fill: "液面高度比例" },
  },
  "drying-tube": {
    zhName: "干燥管",
    description: "球形干燥管，内装颗粒干燥剂",
    props: { granules: "干燥剂颗粒数 (4~24)" },
  },
  "u-tube": {
    zhName: "U 形管",
    description: "装液 U 形玻璃管，两侧液面可不等",
    props: { delta: "两侧液面高度差 (m)" },
  },
  tripod: {
    zhName: "三脚架",
    description: "铁质三脚架",
    props: { height: "架高 (m)" },
  },
  "clay-triangle": {
    zhName: "泥三角",
    description: "铁丝与陶瓷管组成的泥三角",
  },
  "combustion-spoon": {
    zhName: "燃烧匙",
    description: "铜质燃烧匙（可装硫粉/木炭）",
    props: { content: "'sulfur' 硫粉 / 'carbon' 木炭" },
  },
  "ph-meter": {
    zhName: "pH 计",
    description: "笔式 pH 计（主机、显示屏与复合电极）",
    props: { value: "pH 读数（<7 显示酸性指示条）" },
  },

  "stereo-microscope": {
    zhName: "体视显微镜",
    description: "双目体视显微镜（镜座、立柱、双目目镜与上下光源）",
    props: { focus: "调焦位置 (0~1)", light: "底光源是否开启" },
  },
  "glass-slide": {
    zhName: "载玻片与盖玻片",
    description: "载玻片、盖玻片与染色标本",
    props: { specimen: "是否放置标本", coverslip: "是否盖盖玻片" },
  },
  "dissecting-tray": {
    zhName: "解剖盘",
    description: "不锈钢解剖盘与蜡层",
  },
  "dissecting-kit": {
    zhName: "解剖器械",
    description: "解剖刀、剪刀、镊子与解剖针",
  },
  magnifier: {
    zhName: "放大镜",
    description: "带柄双凸放大镜",
    props: { tilt: "镜面倾角 (rad)" },
  },
  hemocytometer: {
    zhName: "血细胞计数板",
    description: "带网格的计数板、盖玻片与滴管",
    props: { grid: "是否显示计数网格" },
  },
  "water-bath": {
    zhName: "恒温水浴锅",
    description: "水浴锅、试管孔、温控旋钮与温度计",
    props: { temperature: "设定温度 (°C)" },
  },
  incubator: {
    zhName: "恒温培养箱",
    description: "带观察窗的培养箱、隔板与培养皿",
    props: { open: "是否开门", shelves: "隔板层数 (1~4)" },
  },

  "sun-earth-moon": {
    zhName: "三球仪",
    description: "太阳、地球、月球与轨道支臂组成的三球仪",
    props: { phase: "地球公转相位 (0~1)" },
  },
  "solar-system": {
    zhName: "太阳系模型",
    description: "太阳与八大行星轨道模型（轨道半径可缩放）",
    props: { spread: "轨道展开倍率 (0.5~1.4)" },
  },
  "water-cycle": {
    zhName: "水循环模型",
    description: "山地、海洋、云层、降水与径流箭头组成的水循环模型",
    props: { rain: "降水强度 (0~1)" },
  },
  volcano: {
    zhName: "火山模型",
    description: "火山锥、火山口、岩浆流与喷发烟柱",
    props: { eruption: "喷发强度 (0~1)" },
  },
  seismograph: {
    zhName: "地震仪",
    description: "立柱框架、摆锤、记录鼓与记录笔",
    props: { swing: "摆锤偏角 (rad)" },
  },
  "celestial-globe": {
    zhName: "天球仪",
    description: "天球、子午圈、地平圈与支架",
    props: { tilt: "天球倾角 (rad)" },
  },

  // —— 第二轮补齐：物理（电/力/光）与化学课标常规器材 ——
  electroscope: {
    zhName: "验电器",
    description: "金属球、绝缘塞、黄铜杆与两片金箔组成的验电器，箔片张角随电荷量变化",
    props: { charge: "电荷量 (0~1)，决定金箔张角", grounded: "是否用导线接地" },
  },
  "friction-electrification-set": {
    zhName: "摩擦起电实验组",
    description: "玻璃棒、橡胶棒、毛皮、丝绸与验电小球组成的摩擦起电实验组",
    props: { rubbed: "是否已摩擦（显示带电微粒）" },
  },
  "magdeburg-hemispheres": {
    zhName: "马德堡半球",
    description: "一对带拉环的黄铜半球，可演示大气压压合后难以拉开",
    props: { separated: "两半球分开距离 (0~0.6)", pumped: "是否抽成真空" },
  },
  "vacuum-bell-jar": {
    zhName: "真空罩与抽气机",
    description: "带密封底座的玻璃钟罩、罩内电铃与旁边的抽气机",
    props: { vacuum: "真空度 (0~1)", ring: "是否放电铃" },
  },
  "electromagnetic-relay": {
    zhName: "电磁继电器",
    description: "线圈、衔铁、弹簧与常开/常闭触点组成的电磁继电器",
    props: { energized: "是否通电吸合" },
  },
  "demountable-transformer": {
    zhName: "可拆变压器",
    description: "U 形铁芯可拆、原副线圈匝数可换的变压器模型",
    props: { ratio: "副线圈匝数比例 (0~1)", ac: "是否接通交流" },
  },
  "ampere-force-demo": {
    zhName: "安培力演示仪",
    description: "蹄形磁铁、铜导轨与可滚动导体棒组成的安培力演示装置",
    props: { current: "电流大小 (0~1)", field: "是否放置磁铁" },
  },
  oscilloscope: {
    zhName: "示波器",
    description: "带荧光屏、栅格、扫描与增益旋钮的示波器",
    props: { amplitude: "波形幅度 (0~1)", waveform: "'sine' 正弦 / 'square' 方波" },
  },
  "cathode-ray-tube": {
    zhName: "阴极射线管",
    description: "带阴极、阳极、偏转线圈与荧光屏的阴极射线管",
    props: { on: "是否通电", deflect: "偏转量 (-1~1)" },
  },
  "faraday-cage": {
    zhName: "静电屏蔽罩",
    description: "金属网罩与罩内验电器，可演示静电屏蔽",
    props: { covered: "是否盖上金属网盖" },
  },

  "physical-balance": {
    zhName: "物理天平",
    description: "立柱、等臂横梁、双托盘与指针刻度组成的物理天平",
    props: { mass: "称量质量 (g)", balanced: "横梁是否平衡" },
  },
  calorimeter: {
    zhName: "量热器",
    description: "双壁量热器、隔热盖、搅拌器与温度计",
    props: { level: "液面比例 (0~0.8)", temperature: "温度 (°C)" },
  },
  "fire-syringe": {
    zhName: "压缩空气点火仪",
    description: "厚壁玻璃筒、活塞与筒底硝化棉组成的压缩点火装置",
    props: { compressed: "活塞下压量 (0~1)", fired: "是否点燃" },
  },
  "combustion-engine-model": {
    zhName: "汽油机模型",
    description: "气缸剖视、活塞、连杆、曲轴、气门与火花塞组成的四冲程模型",
    props: { angle: "曲轴转角 (rad)", running: "是否点火运转" },
  },
  "wheel-axle": {
    zhName: "轮轴",
    description: "大轮、细轴与支架组成的轮轴，可演示省力",
    props: { ratio: "轮径比 (1~5)", load: "悬挂重物数量" },
  },
  "suction-cup": {
    zhName: "吸盘",
    description: "橡胶吸盘、挂钩与重物，可演示大气压",
    props: { attached: "是否吸附", load: "挂重数量" },
  },
  "centripetal-force-demo": {
    zhName: "向心力演示器",
    description: "转盘、两支测力筒、配重球与防护罩组成的向心力演示器",
    props: { speed: "转速 (0~1)", radius: "旋转半径 (m)" },
  },
  "projectile-ramp": {
    zhName: "平抛运动实验器",
    description: "斜槽、可调高度支架、坐标记录板与重垂线",
    props: { height: "释放高度 (m)", ballAt: "小球在斜槽上的位置 (0~1)" },
  },
  "submarine-model": {
    zhName: "潜水艇模型",
    description: "艇体、指挥台、水舱与螺旋桨组成的潜水艇模型",
    props: { depth: "下潜深度 (0~1)", blowing: "是否排水上浮" },
  },
  "piston-pump": {
    zhName: "活塞式抽水机",
    description: "圆筒、活塞、连杆、把手与两个单向阀组成的抽水机模型",
    props: { angle: "把手转角 (rad)", running: "是否出水" },
  },
  "clinical-thermometer": {
    zhName: "体温计",
    description: "缩口玻璃管体温计，含水银柱与刻度",
    props: { temperature: "体温 (35~42 °C)" },
  },
  "digital-sensor": {
    zhName: "数字传感器",
    description: "带液晶屏与探头的数字传感器，可切换温度/光照/声音/运动",
    props: { kind: "'temperature' / 'light' / 'sound' / 'motion'", value: "显示值 (0~1)" },
  },

  "camera-model": {
    zhName: "照相机模型",
    description: "机身、皮腔、镜头与毛玻璃取景屏组成的照相机模型",
    props: { focus: "调焦 (0~1)", aperture: "光圈 (0~1)" },
  },
  "projector-model": {
    zhName: "投影仪模型",
    description: "光源、聚光镜、幻灯片夹与投影镜头",
    props: { distance: "投影距离 (m)", on: "是否开灯" },
  },
  spectrometer: {
    zhName: "分光计",
    description: "带角度盘的底座、准直管、可转望远镜与三棱镜台",
    props: { angle: "望远镜转角 (rad)" },
  },
  "oil-film-tray": {
    zhName: "油膜法实验盘",
    description: "浅盘、水面、痱子粉层与油膜圆斑",
    props: { spread: "油膜扩展 (0~1)", dropped: "是否滴入油酸" },
  },

  "flat-bottom-flask": {
    zhName: "平底烧瓶",
    description: "平底圆身、带颈口的玻璃烧瓶",
    props: { fill: "液面比例 (0~0.85)" },
  },
  "three-neck-flask": {
    zhName: "三口烧瓶",
    description: "圆底三口烧瓶，中口与两个斜口",
    props: { fill: "液面比例 (0~0.7)" },
  },
  "wide-mouth-bottle": {
    zhName: "广口瓶",
    description: "磨砂广口试剂瓶与瓶塞，盛放固体",
    props: { fill: "固体量比例 (0~0.85)" },
  },
  "dropping-bottle": {
    zhName: "滴瓶",
    description: "带胶头滴管的棕色滴瓶",
    props: { fill: "液面比例 (0~0.85)" },
  },
  "kipp-generator": {
    zhName: "启普发生器",
    description: "球形漏斗、反应球、底座与活塞组成的气体发生器",
    props: { valve: "活塞开度 (0~1)" },
  },
  "alcohol-blowtorch": {
    zhName: "酒精喷灯",
    description: "座式酒精喷灯，含预热盘、喷管与空气调节",
    props: { on: "是否点燃", flameSize: "火焰大小" },
  },
  "buchner-funnel": {
    zhName: "布氏漏斗",
    description: "带多孔瓷板与下管的布氏漏斗",
  },
  "suction-flask": {
    zhName: "抽滤瓶",
    description: "带侧管的锥形抽滤瓶",
    props: { fill: "滤液比例 (0~0.7)" },
  },
  desiccator: {
    zhName: "干燥器",
    description: "带多孔瓷板与磨口盖的干燥器",
    props: { covered: "是否盖盖" },
  },
  "salt-bridge": {
    zhName: "盐桥",
    description: "装琼脂饱和溶液的 U 形盐桥",
  },
  "electrolysis-cell": {
    zhName: "电解槽",
    description: "玻璃电解槽、两支石墨电极与接线柱",
    props: { powered: "是否通电（电极冒气泡）", level: "液面比例 (0~0.75)" },
  },
  "galvanic-cell": {
    zhName: "原电池装置",
    description: "锌半电池、铜半电池、盐桥与导线灯泡组成的原电池",
    props: { connected: "是否接通导线" },
  },
  "test-tube-brush": {
    zhName: "试管刷",
    description: "铁丝骨架、螺旋刷毛与手柄",
  },
  "spot-plate": {
    zhName: "点滴板",
    description: "六孔白色点滴板，可滴加试剂",
    props: { drops: "已滴孔数 (0~6)" },
  },
  "iron-ring": {
    zhName: "铁圈",
    description: "铁架台用铁圈与固定夹",
    props: { radius: "铁圈半径 (m)" },
  },
  "pipette-pump": {
    zhName: "洗耳球",
    description: "橡胶洗耳球，带锥形接口",
  },
  "funnel-rack": {
    zhName: "漏斗架",
    description: "木质漏斗架，带两层铁圈",
    props: { rings: "铁圈层数 (1~3)" },
  },
  "cork-borer": {
    zhName: "打孔器",
    description: "一套三支不同直径的打孔器与手柄",
  },

  // —— 第三轮课标缺口扩容：物理 6 + 化学 11 + 生物 15 + 地理 25 = 57 件 ——
  "wimshurst-machine": {
    zhName: "感应起电机",
    description: "双盘相对旋转感应起电机，玻璃介质盘带12片铝箔扇形贴片，配集电梳、两只莱顿瓶、放电叉球隙与摇柄，静电系列演示用",
    props: { speed: "摇柄转速 0~1，驱动两盘相对反转与摇柄转角，≥0.55 时球隙出火花", spark: "是否允许显示放电火花" },
  },
  "resonance-pendulum": {
    zhName: "受迫振动和共振摆",
    description: "黄铜横梁挂摆长渐变的四只单摆，中央驱动摆经钢簧片带动横梁，与驱动摆等长的摆以最大摆幅共振，带摆动参考弧线",
    props: { bobs: "单摆数量 3~4（默认4，摆长自0.52m渐减）", driveAmplitude: "驱动摆初始偏角弧度 0~0.8，等长摆按0.72倍随动" },
  },
  "photoelectric-effect-demo": {
    zhName: "光电效应实验装置",
    description: "底座上紫外灯管横照可调升降锌板，铜联线接验电器，金箔张角指示锌板带电状态，紫外灯可见紫光光束",
    props: { uvOn: "紫外灯是否开启，控制灯管发光与紫光光束", zincCharged: "锌板是否带电，驱动验电器金箔张角（带电0.42rad/放电0.06rad）" },
  },
  "geiger-counter": {
    zhName: "盖革计数器",
    description: "后仰手持主机带表盘指针、量程旋钮、喇叭孔与计数指示灯，配圆柱铝探棒（端部黄铜环+云母探测窗），编织电缆相连",
    props: { reading: "表盘读数 0~1，驱动指针在弧形刻度上偏转", cps: "计数率，>20 时点亮计数指示灯" },
  },
  "data-logger": {
    zhName: "数据采集器",
    description: "楔形斜面屏主机，点阵屏按通道数显示多条实时波形，顶部4通道BNC端口接入带色环的传感器探头线",
    props: { channels: "接入传感器通道数 1~4（默认2），决定端口连线与屏上波形条数", display: "屏幕波形幅度 0~1，驱动点阵波形形状" },
  },
  barometer: {
    zhName: "空盒气压计",
    description: "座式黄铜圆壳空盒气压计，白底黑字270°刻度盘配红指针，顶部带悬挂环，木质底座黄铜立柱承托",
    props: { pressure: "气压读数 kPa（默认101.3，量程95~105线性映射指针-132°~+132°）" },
  },
  "filter-paper": {
    zhName: "滤纸",
    description: "三张圆形滤纸叠放（微卷曲+十字折痕），旁边一张折成四分之一圆锥待用，过滤实验耗材",
    props: { count: "叠放张数 1~5", folded: "是否附一张折成四分之一圆锥的滤纸", radius: "滤纸半径（米）" },
  },
  "delivery-adapter": {
    zhName: "牛角管",
    description: "玻璃弯管：一端长直管贴地，弯折成上翘出液短嘴，管口斜切带椭圆沿",
    props: { length: "长直管长（米）", bendAngle: "弯折内角（度，常规110~120）", radius: "管外径半径（米）" },
  },
  "rubber-tubing": {
    zhName: "乳胶管",
    description: "灰白橡胶软管自然弯垂的一段：中段下垂弧+两端落地斜段与贴地余量，落点带压扁压痕",
    props: { length: "管全长（米，决定弧与斜段比例）", color: "管体颜色" },
  },
  "pinch-clamp": {
    zhName: "止水夹",
    description: "塑料簧式管夹：夹体+压臂+上下夹齿+扭簧，夹住一小段两端落地的乳胶管",
    props: { closed: "夹合状态（true 夹紧 / false 松开）" },
  },
  "platinum-wire": {
    zhName: "铂丝",
    description: "焰色反应用铂丝：细直银亮铂丝竖在玻璃柄棒顶端熔封，可选丝端小环",
    props: { length: "铂丝露出长度（米）", rodLength: "玻璃柄棒长（米）", loop: "丝端是否弯成小环" },
  },
  "safety-goggles": {
    zhName: "护目镜",
    description: "一体透明镜片+黑色上下胶框+带透气孔侧护翼+向后微垂的弹性头带，平放台面",
    props: { vents: "每侧透气孔数 0~6" },
  },
  "lab-coat": {
    zhName: "实验服",
    description: "白大褂搭在简易挂杆上：底座+立杆+挂钩，肩、前后身片、两袖、翻领、纽扣俱全",
  },
  "protective-gloves": {
    zhName: "防护手套",
    description: "一只自然摊开、一只横转对搭其上的蓝胶乳胶手套，五指用胶囊体",
  },
  "eyewash-station": {
    zhName: "洗眼器",
    description: "立式洗眼器：铸铁底座+立管+双绿喷头+绿色手推踏板+进水支管与手轮",
    props: { flowOn: "是否喷出水柱、水滴与地面积水" },
  },
  "fire-extinguisher": {
    zhName: "灭火器",
    description: "红色瓶体+黑色胶管喇叭喷嘴+黄铜阀头压把+压力表+保险销铅封+底座",
    props: { pressurized: "压力表指针指向绿区（否则倒向红区）" },
  },
  "first-aid-kit": {
    zhName: "急救箱",
    description: "白色急救箱：红十字标志+提手+黄铜搭扣+后沿铰链，开盖露出红色内衬与纱布盒",
    props: { lidOpen: "开盖程度 0~1，绕后沿上翻" },
  },
  "photosynthesis-demo": {
    zhName: "光合作用演示器",
    description: "玻璃钟罩内水槽养金鱼藻，倒扣漏斗收集氧气泡入倒置集气管，台灯从上方照射，lightOn 开灯、oxygenRate 驱动气泡串与集气段",
    props: { lightOn: "台灯是否点亮，驱动灯泡/光斑/杆上指示", oxygenRate: "光合放氧速率 0~1，驱动气泡串数量与集气管气段高度" },
  },
  "transpiration-demo": {
    zhName: "蒸腾作用演示器",
    description: "带叶枝条经软木塞插在玻璃量管上，油膜封液面，transpired 驱动液面沿固定刻度下降、红色指针随动",
    props: { transpired: "已蒸腾水量 0~1，驱动量管液面高度与红色读数指针" },
  },
  "inoculating-loop": {
    zhName: "接种环",
    description: "胶木隔热柄（防滑环+尾帽+黄铜箍）+铬丝前端，环丝带菌膜/直针两态，平放台面的微生物接种工具",
    props: { loopOpen: "前端形态，true=环丝（带菌膜），false=直针" },
  },
  autoclave: {
    zhName: "高压蒸汽灭菌锅",
    description: "立式圆罐高压灭菌锅，门盖螺栓+压力表+安全阀+控制面板，湿热灭菌用",
    props: { pressure: "锅内压力 0~1，驱动表针与指示灯" },
  },
  "laminar-flow-cabinet": {
    zhName: "超净工作台",
    description: "立式箱体：前斜玻璃窗+侧玻璃+内部多孔台面+顶部滤芯格栅与散流网，风机指示与层流气幕随 fanOn",
    props: { fanOn: "风机与照明是否开启，点亮灯带/指示灯并显示下行气幕" },
  },
  "ecosystem-bottle": {
    zhName: "生态缸",
    description: "密封玻璃生态缸：底土沙石水洼+苔藓草皮+小植物株+鹅卵石，顶盖可扣合（软木密封条）或绕后沿掀开",
    props: { sealed: "顶盖是否扣合，false 时玻璃盖向后掀开" },
  },
  "quadrat-frame": {
    zhName: "样方框",
    description: "四段铝管方框+四角铸铝直角接头（紧定螺栓+红色六角帽），边中点白胶带标记，大于0.5m自动加分区细绳，平放调查用",
    props: { size: "样方边长（米，0.3~1.2，默认1m，联动管长/接头位/分区绳）" },
  },
  "segregation-ratio-kit": {
    zhName: "性状分离比模拟实验装置",
    description: "甲/乙两只小桶各装红白两色彩球（约3:1），桶底为轴可倾斜倒球，前侧托盘承接，演示性状分离比",
    props: { ballCount: "每桶彩球数（4~16，红白约3:1）", tilt: "两桶倾斜倒球程度（0~1）" },
  },
  "bio-skeleton-model": {
    zhName: "人体骨骼模型",
    description: "1:2站姿人体骨骼：颅骨/15节S弯脊柱/7对肋环+胸骨/骨盆/四肢简化骨段，挂杆底座，总高约0.9m",
    showBench: false,
  },
  "bio-torso-model": {
    zhName: "人体半身解剖模型",
    description: "半身躯干剖开：胸腔双肺+心脏+膈+肝胃肠器官块，organs 驱动器官整体微抬离（可拆演示），底座立杆",
    props: { organs: "器官是否整体微抬离（可拆演示）" },
  },
  "bio-seed-model": {
    zhName: "种子结构模型",
    description: "放大豆科种子：种皮/两片子叶/胚芽胚轴胚根着色区分，木托碟+图例色点，cutaway 切换闭合/剖面",
    props: { cutaway: "true 剖面示胚结构 / false 闭合整豆" },
  },
  "bio-virus-model": {
    zhName: "病毒模型",
    description: "T4噬菌体：低段数棱面头部+26粒衣壳珠列+螺旋尾鞘珠列+尾管+六棱基盘与六根两段折尾丝，立于底座",
  },
  "bio-prepared-slides": {
    zhName: "生物玻片标本套装",
    description: "木盒装7片染色玻片（标签色带七色，各有盖片标本），盒盖后掀内衬绒布，一片斜立展示",
    props: { shown: "斜立展示的玻片序号（0~6，越界自动收拢）" },
  },
  "insect-life-specimen": {
    zhName: "昆虫生活史标本",
    description: "家蚕生活史标本盒四格：卵（桑叶上卵粒）/幼虫（9节S弯蚕体）/蛹（三节纺锤）/成虫（双对翅蚕蛾），玻璃面盖",
    props: { stage: "红点+铜针高亮的虫态（0卵/1幼虫/2蛹/3成虫）" },
  },
  "vertebrate-skeleton-specimen": {
    zhName: "脊椎动物骨骼标本",
    description: "兔/鸽骨骼标本：简化脊柱/肋/四肢/头骨固定于木底座双支杆（杆顶托环贴身），animal 切换兔或鸽",
    props: { animal: "取 'rabbit' 兔骨骼 / 'pigeon' 鸽骨骼" },
  },
  sundial: {
    zhName: "日晷仪",
    description: "木石底座+石制圆盘晷面（12时辰刻线）+倾斜铜晷针，shadowAngle 驱动晷面投影线方位",
    props: { shadowAngle: "太阳时角 0~1，驱动晷面暗色投影线的方位角" },
  },
  planisphere: {
    zhName: "活动星盘",
    description: "黄铜座立式双圆盘：下层深蓝星图盘（星点+星座连线）+上层镂空地平窗口盘（粗环+辐条+指标片），中轴铆钉可转",
    props: { rotationHour: "时刻 0~24，驱动上层镂空窗口盘的转盘角" },
  },
  "digital-globe": {
    zhName: "多媒体球幕投影演示仪",
    description: "立柱托举深色球幕（大陆色块+经纬网格线），底座控制面板带液晶条/旋钮/指示灯，displayMode 切换球面着色",
    props: { displayMode: "球面着色模式：terrain 地形 / climate 气候带色环 / night 夜光城市灯点" },
    showBench: false,
  },
  "stevenson-screen": {
    zhName: "百叶箱",
    description: "白色百叶箱：双层错缝百叶条四壁+可开双层门盖+四条支腿+箱内小仪器+顶部双层盖与烟囱帽",
    props: { doorOpen: "门盖开合，true 时门盖绕左缘铰链向外翻开露出箱内" },
    showBench: false,
  },
  "wet-dry-bulb-thermometer": {
    zhName: "干湿球温度表",
    description: "木挂板白底刻度，左右并排双温度计（干球/湿球），湿球带纱布套+小水杯+托板，顶部黄铜挂环",
    props: { dryTemp: "干球温度 0~50℃，驱动左支液柱高度", wetTemp: "湿球温度 0~50℃，驱动右支液柱高度" },
  },
  "rain-gauge": {
    zhName: "雨量筒",
    description: "铸铁底座+金属圆筒+顶部承水漏斗（带滤网），配套刻度玻璃量杯置于座侧，量杯水位随降水变化",
    props: { rainfall: "降水量 0~1，驱动量杯水位与五道刻线的对应关系" },
  },
  anemometer: {
    zhName: "风向风速仪",
    description: "三脚架底座+立杆，杆顶风向标（箭头+尾翼+配重）与三杯式风杯组（横臂三杯+动感残影环）",
    props: { windSpeed: "风速 0~1.5，驱动风杯组旋转角与残影环浓度", windDir: "风向 0~1（映射整圈），驱动风向标方位" },
    showBench: false,
  },
  "weather-station": {
    zhName: "校园自动气象观测系统",
    description: "混凝土基座+立杆集成站：顶部风向标+三杯风速杯，中部南倾太阳能板+百叶辐射罩，下部主机盒（液晶屏+状态灯+键盘）",
    props: { online: "在线状态，驱动液晶屏绿色数据条/离线黑屏与状态指示灯颜色", windSpeed: "风速 0~1.5，驱动顶部风杯组旋转角与残影环", windDir: "风向 0~1（映射整圈），驱动顶部风向标方位" },
    showBench: false,
  },
  "earthquake-demo-model": {
    zhName: "地震演示模型",
    description: "木质底板两地块沿斜断层错动（上盘抬升下盘下降），倾斜房屋与完好房屋对比，附挤压与升降震动箭头",
    props: { offset: "断层垂直错距（米，0~0.22）" },
    showBench: false,
  },
  "fluvial-landform-model": {
    zhName: "流水地貌模型",
    description: "长条底板串联上游V形峡谷、中游蛇曲点坝、下游冲积扇与三角洲，蓝色河道蜿蜒入海，红色指示针高亮河段",
    props: { stage: "高亮河段（0峡谷/1蛇曲/2冲积扇三角洲）" },
    showBench: false,
  },
  "karst-landform-model": {
    zhName: "喀斯特地貌模型",
    description: "灰岩底座峰林石柱成排，前部剖开溶洞示石钟乳、石笋、石柱与地下暗河蓝色带",
    props: { cut: "是否显示溶洞剖面（否时为完整灰岩）" },
    showBench: false,
  },
  "aeolian-landform-model": {
    zhName: "风蚀地貌模型",
    description: "黄土底板布风蚀蘑菇（上大下小）、雅丹平行垄槽、新月形沙丘（弧背与两翼），三道红色风矢示主风向",
    props: { windDir: "主风风向（弧度，0为沿+x吹，联动风矢/垄槽/沙丘朝向）" },
    showBench: false,
  },
  "glacial-landform-model": {
    zhName: "冰川地貌模型",
    description: "山地底板示U形谷陡壁平底剖面、角峰、冰斗围椅凹地与白色冰川带冰舌，谷缘布冰碛色点",
    showBench: false,
  },
  "five-landform-model": {
    zhName: "五种地形模型",
    description: "长条底板并排山地尖峰、高原平顶陡崖、盆地周高中低、平原河曲、丘陵缓丘五块微缩地形，各带黄铜立牌",
    showBench: false,
  },
  "earth-interior-model": {
    zhName: "地球内部构造模型",
    description: "1/4剖切球：蓝绿地表壳带绿地斑块、黄橙地幔、红外地核、亮红内核，剖面同心圈层着色并附层位标牌",
    props: { cut: "是否显示1/4剖切与圈层断面（否时为完整地球）" },
    showBench: false,
  },
  "rock-mineral-specimens": {
    zhName: "岩石矿物标本",
    description: "木盒六格分放花岗岩斑晶、玄武岩、石灰岩、石英晶簇、云母片、方解石菱面体，白标签与玻璃面盖",
  },
  "fossil-specimens": {
    zhName: "化石标本",
    description: "标本盒四块灰岩石板浅浮雕：三叶虫分节、菊石螺旋、鱼形尾鳍、植物叶脉印痕，配白标签与玻璃盖",
  },
  "soil-specimens": {
    zhName: "土壤标本",
    description: "五格剖面箱并排砖红壤、红壤、紫色土、黑钙土、水稻土五色土柱，各柱表土到底土分层色带，格底白标签",
  },
  "geological-compass": {
    zhName: "地质罗盘",
    description: "方形黄铜翻盖罗盘：盖内镜面、方位刻度圈、红钢磁针、角部水准泡、侧倾角仪半圆刻度与指针",
    props: { lidOpen: "翻盖开角（弧度，0合盖，默认1.8）", needle: "磁针方位（弧度）" },
  },
  "geological-hammer": {
    zhName: "地质锤",
    description: "一头平敲击面一头尖锥的钢头地质锤，木柄带皮条缠箍斜放台面，柄眼销钉与钢楔细节",
    props: { style: "锤头形式：pick 尖头 / chisel 扁刃" },
  },
  "china-relief-map": {
    zhName: "中国立体地形模型",
    description: "立式支架承中国轮廓浮雕板，三级阶梯台地色块（青藏棕/中部黄/东部绿）+四大高原盆地平原凹凸起伏+海南台湾点+南海诸岛小图（九段虚线+岛点）+经纬细线",
    props: { region: "高亮地形区（qingzang/tarim/junggar/neimenggu/huangtu/yungui/sichuan/dongbei/huabei/changjiang/dongnan/none，高亮块变红抬升加框）" },
    showBench: false,
  },
  "world-relief-map": {
    zhName: "世界立体地形模型",
    description: "立式支架承世界浮雕板，七大洲色块起伏+四大洋蓝面+赤道红实线/回归线/极圈+山系起伏+八大岛屿点缀+大洲黄铜针铭牌，highlight 高亮某大洲变红加框",
    props: { highlight: "高亮大洲（asia/europe/africa/northamerica/southamerica/oceania/antarctica/none）", labels: "各大洲铭牌开关，默认 true" },
    showBench: false,
  },
  "soil-sampling-kit": {
    zhName: "土壤采样观察工具",
    description: "帆布卷袋摊开分格摆放：方头铁锹（D字柄）+手铲+三只自封采样袋（内装三色土块）+pH试纸盒（四色试纸）+标签笔+记录卡，layout 切换卷起/摊开",
    props: { layout: "摆放状态：open 摊开 / rolled 卷起，默认 open" },
  },
  "handheld-gps": {
    zhName: "手持GPS接收机",
    description: "灰黄双色壳手持机：液晶屏（经纬度/海拔读数条+6格卫星信号条）+十字方向键+红绿功能键+顶部螺旋天线+腕带垂环，satellites 驱动信号格点亮数与读数明暗（0 为搜索态）",
    props: { satellites: "锁定卫星数 0~8，驱动屏上信号格与读数显示" },
  },
  "gis-teaching-system": {
    zhName: "GIS教学系统",
    description: "桌面工作站：显示器屏幕叠合底图/等高线层/道路层三层地图+侧边图层面板绿棕红三色标点亮状态+主机箱（电源键/指示灯/散热栅）+键盘+鼠标连线",
    props: { layer: "图层组合：basemap 仅底图 / contour 底图+等高线 / road 底图+道路 / all 全部，默认 all" },
  },
};

Object.assign(FRAME, {
  electroscope: [0.38, 0.62],
  "friction-electrification-set": [0.92, 0.3],
  "magdeburg-hemispheres": [0.62, 0.56],
  "vacuum-bell-jar": [1.0, 0.62],
  "electromagnetic-relay": [0.46, 0.3],
  "demountable-transformer": [0.8, 0.5],
  "ampere-force-demo": [0.8, 0.46],
  oscilloscope: [0.56, 0.46],
  "cathode-ray-tube": [0.9, 0.4],
  "faraday-cage": [0.64, 0.5],

  "physical-balance": [0.9, 0.64],
  calorimeter: [0.52, 0.56],
  "fire-syringe": [0.5, 0.5],
  "combustion-engine-model": [0.8, 0.46],
  "wheel-axle": [0.66, 0.5],
  "suction-cup": [0.5, 0.36],
  "centripetal-force-demo": [0.74, 0.5],
  "projectile-ramp": [1.04, 0.78],
  "submarine-model": [0.9, 0.42],
  "piston-pump": [0.72, 0.7],
  "clinical-thermometer": [0.5, 0.06],
  "digital-sensor": [0.4, 0.46],

  "camera-model": [0.52, 0.32],
  "projector-model": [1.1, 0.42],
  spectrometer: [0.72, 0.5],
  "oil-film-tray": [0.8, 0.2],

  "flat-bottom-flask": [0.34, 0.44],
  "three-neck-flask": [0.42, 0.52],
  "wide-mouth-bottle": [0.34, 0.5],
  "dropping-bottle": [0.18, 0.54],
  "kipp-generator": [0.46, 0.84],
  "alcohol-blowtorch": [0.4, 0.64],
  "buchner-funnel": [0.4, 0.4],
  "suction-flask": [0.5, 0.5],
  desiccator: [0.52, 0.56],
  "salt-bridge": [0.34, 0.38],
  "electrolysis-cell": [0.5, 0.52],
  "galvanic-cell": [0.9, 0.52],
  "test-tube-brush": [0.46, 0.18],
  "spot-plate": [0.5, 0.08],
  "iron-ring": [0.44, 0.36],
  "pipette-pump": [0.3, 0.34],
  "funnel-rack": [0.46, 0.82],
  "cork-borer": [0.42, 0.2],
});

// 第三轮课标缺口扩容 57 件外廓
Object.assign(FRAME, {
  "wimshurst-machine": [0.66, 0.72],
  "resonance-pendulum": [0.92, 0.94],
  "photoelectric-effect-demo": [0.84, 0.57],
  "geiger-counter": [0.5, 0.21],
  "data-logger": [0.4, 0.2],
  barometer: [0.28, 0.5],
  "filter-paper": [0.39, 0.12],
  "delivery-adapter": [0.3, 0.1],
  "rubber-tubing": [0.37, 0.16],
  "pinch-clamp": [0.21, 0.15],
  "platinum-wire": [0.02, 0.19],
  "safety-goggles": [0.35, 0.06],
  "lab-coat": [0.24, 0.6],
  "protective-gloves": [0.2, 0.05],
  "eyewash-station": [0.33, 0.96],
  "fire-extinguisher": [0.2, 0.48],
  "first-aid-kit": [0.24, 0.26],
  "photosynthesis-demo": [0.66, 0.48],
  "transpiration-demo": [0.3, 0.57],
  "inoculating-loop": [0.35, 0.05],
  autoclave: [0.52, 0.68],
  "laminar-flow-cabinet": [0.92, 0.94],
  "ecosystem-bottle": [0.26, 0.2],
  "quadrat-frame": [1.0, 0.06],
  "segregation-ratio-kit": [0.36, 0.21],
  "bio-skeleton-model": [0.4, 0.9],
  "bio-torso-model": [0.2, 0.39],
  "bio-seed-model": [0.19, 0.26],
  "bio-virus-model": [0.2, 0.31],
  "bio-prepared-slides": [0.3, 0.14],
  "insect-life-specimen": [0.36, 0.06],
  "vertebrate-skeleton-specimen": [0.3, 0.24],
  sundial: [0.68, 0.42],
  planisphere: [0.65, 0.72],
  "digital-globe": [0.62, 1.32],
  "stevenson-screen": [0.62, 1.06],
  "wet-dry-bulb-thermometer": [0.3, 0.5],
  "rain-gauge": [0.36, 0.46],
  anemometer: [0.46, 1.4],
  "weather-station": [0.5, 1.62],
  "earthquake-demo-model": [1.3, 0.62],
  "fluvial-landform-model": [1.4, 0.42],
  "karst-landform-model": [1.2, 0.63],
  "aeolian-landform-model": [1.2, 0.4],
  "glacial-landform-model": [1.25, 0.57],
  "five-landform-model": [1.4, 0.4],
  "earth-interior-model": [0.68, 0.64],
  "rock-mineral-specimens": [0.37, 0.08],
  "fossil-specimens": [0.4, 0.07],
  "soil-specimens": [0.4, 0.15],
  "geological-compass": [0.12, 0.13],
  "geological-hammer": [0.34, 0.11],
  "china-relief-map": [1.2, 1.5],
  "world-relief-map": [1.35, 1.5],
  "soil-sampling-kit": [0.75, 0.1],
  "handheld-gps": [0.2, 0.25],
  "gis-teaching-system": [1.0, 0.62],
});

function splitSections(text) {
  const out = new Map();
  const re = /\/\* @component ([\w-]+) \*\//g;
  const hits = [...text.matchAll(re)];
  hits.forEach((hit, i) => {
    const bodyStart = hit.index + hit[0].length;
    const bodyEnd = i + 1 < hits.length ? hits[i + 1].index : text.length;
    out.set(hit[1], text.slice(bodyStart, bodyEnd).trim() + "\n");
  });
  return out;
}

function splitTopLevel(text) {
  const parts = [];
  let depth = 0;
  let quote = null;
  let buf = "";
  for (const ch of text) {
    if (quote) {
      buf += ch;
      if (ch === quote) quote = null;
      continue;
    }
    if (ch === '"' || ch === "'" || ch === "`") {
      quote = ch;
      buf += ch;
      continue;
    }
    if (ch === "[" || ch === "{" || ch === "(") depth++;
    if (ch === "]" || ch === "}" || ch === ")") depth--;
    if (ch === "," && depth === 0) {
      parts.push(buf);
      buf = "";
      continue;
    }
    buf += ch;
  }
  if (buf.trim()) parts.push(buf);
  return parts;
}

function inferType(expr) {
  if (expr.startsWith("[")) return "vec3";
  if (expr === "true" || expr === "false") return "boolean";
  if (/^["'`]/.test(expr)) return "string";
  if (/^-?\d/.test(expr)) return "number";
  return "any";
}

function parseComponent(code) {
  const head = code.match(/export function (\w+)\(\{([\s\S]*?)\}\)\s*\{/);
  if (!head) throw new Error("无法解析组件函数签名：" + code.slice(0, 80));
  const exportName = head[1];
  const params = splitTopLevel(head[2])
    .map((raw) => raw.trim())
    .filter((raw) => raw && !raw.startsWith("..."))
    .map((raw) => {
      const eq = raw.indexOf("=");
      if (eq < 0) return null;
      const key = raw.slice(0, eq).trim();
      const expr = raw.slice(eq + 1).trim();
      let value;
      try {
        value = Function("return (" + expr + ")")();
      } catch {
        value = expr;
      }
      return { key, type: inferType(expr), value };
    })
    .filter(Boolean)
    // at / rotation / scale 是挂载器的标准空间属性，不进 defaults 与参数表
    .filter((p) => !["at", "rotation", "scale"].includes(p.key));
  return { exportName, params };
}

function buildExtraApparatus() {
  const specs = [];
  for (const group of CATEGORY_FILES) {
    const source = fs.readFileSync(path.join(SRC_DIR, group.file), "utf8");
    const sections = splitSections(source);
    for (const [id, code] of sections) {
      const meta = META[id];
      if (!meta) throw new Error(`缺少元数据：${id}`);
      const { exportName, params } = parseComponent(code);
      const defaults = {};
      const propsSchema = [];
      for (const p of params) {
        defaults[p.key] = p.value;
        propsSchema.push({
          key: p.key,
          type: p.type,
          default: p.value,
          desc: (meta.props && meta.props[p.key]) || p.key,
        });
      }
      const auto = frameToCamera(FRAME[id] || [1, 1]);
      specs.push({
        id,
        exportName,
        zhName: meta.zhName,
        category: group.category,
        discipline: group.discipline,
        author: "handwritten",
        internal: null,
        defaults,
        showBench: meta.showBench ?? group.showBench ?? true,
        environment: group.environment,
        propsSchema,
        description: meta.description,
        camera: meta.camera || auto.camera,
        target: meta.target || auto.target,
        customCode: () => code,
      });
    }
  }
  return specs;
}

export const EXTRA_APPARATUS = buildExtraApparatus();
