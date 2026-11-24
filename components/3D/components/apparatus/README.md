# 3D/components/apparatus — 343 个独立拆分的单个 3D 仪器/组件

## 职责

按 **一器材一目录** 封装了 **343 个**可单独挂载、单独调参或自由组合的 3D 实验室仪器组件，分两批来源：

- **162 件「抽离件」**：从原站 143 个实验场景与共享层抽出（显式拆分了直流电压表 `Voltmeter` 与直流电流表 `Ammeter`，并把原先散落在单实验内部的滑动变阻器 `SlidingRheostat`、定值电阻 `FixedResistor`、托盘天平 `PanBalance`、电子天平 `ElectronicBalance`、条形磁铁 `BarMagnet`、小磁针 `MagneticCompass`、凸透镜 `ConvexLens`、平面镜 `PlaneMirror`、三棱镜 `TriangularPrism`、螺旋测微器 `Micrometer`、螺线管 `SolenoidCoil`、电磁打点计时器 `TickerTimer`、直形冷凝管 `LiebigCondenser`、温度计 `Thermometer` 等全部抽离独立）。组件内部包一层 `_shared/runtime.js` 的压缩符号，`manifest.sourceSymbol` 记录来源符号。
- **181 件「手写件」**：原站没有、但初高中实验台必备的常规器材（电阻箱、多用电表、游标卡尺、秒表、光电门、漏斗、试管、显微镜、三球仪……），全部用原生 Three.js 几何手写，不使用压缩符号；源码在 [`scripts/apparatus_src/`](../../scripts/apparatus_src/)，共用材质见 [`_shared/lab-kit.js`](../_shared/lab-kit.js)。

## 内容

- [`index.js`](index.js)：统一导出全部 343 个仪器组件及 `APPARATUS_CATALOG`、`APPARATUS_LOADERS`、`loadApparatus(id)`、`mountApparatusById(id, el, opts)`、`listApparatus(filter)`
- [`catalog.json`](catalog.json)：全部 343 个独立器材的 props、默认机位与关联实验索引
- [`gallery.html`](../gallery.html)：按分类浏览、点击即挂载、可实时改参的静态总览页（用 `npm run gallery` 启动本地服务）

### 电学与磁学（58 个）

| 目录 id | 导出组件 | 中文名称 | 核心属性 | 复用/关联 |
|---|---|---|---|---|
| `voltmeter` | [`Voltmeter`](voltmeter/README.md) | 直流电压表 | `value, max, title, size, terminals` | 1 项 |
| `ammeter` | [`Ammeter`](ammeter/README.md) | 直流电流表 | `value, max, title, size, terminals` | 2 项 |
| `dc-meter` | [`DCMeter`](dc-meter/README.md) | 通用直流电流/电压表 | `value, max, unit, title, size, terminals` | 3 项 |
| `compact-voltmeter` | [`CompactVoltmeter`](compact-voltmeter/README.md) | 高中紧凑型电压表 | `name, value, polarity` | 2 项 |
| `compact-ammeter` | [`CompactAmmeter`](compact-ammeter/README.md) | 高中紧凑型电流表 | `name, value, polarity` | 2 项 |
| `pedestal-meter` | [`PedestalMeter`](pedestal-meter/README.md) | 立柱台座直流表 | `value, max, unit, title` | 1 项 |
| `power-supply` | [`PowerSupply`](power-supply/README.md) | 可调直流学生电源 | `voltage, currentMode` | 3 项 |
| `dc-source-box` | [`DCSourceBox`](dc-source-box/README.md) | 高中直流电池盒电源 | `title, value` | 2 项 |
| `knife-switch` | [`KnifeSwitch`](knife-switch/README.md) | 单刀开关 | `closed` | 3 项 |
| `compact-switch` | [`CompactSwitch`](compact-switch/README.md) | 高中紧凑型单刀开关 | `closed` | 2 项 |
| `light-bulb` | [`LightBulb`](light-bulb/README.md) | 小灯泡（2.5V 0.3A） | `brightness` | 2 项 |
| `fixed-resistor` | [`FixedResistor`](fixed-resistor/README.md) | 定值绕线电阻 | `ohms` | 1 项 |
| `sliding-rheostat` | [`SlidingRheostat`](sliding-rheostat/README.md) | 滑动变阻器 | `load` | 2 项 |
| `solenoid-coil` | [`SolenoidCoil`](solenoid-coil/README.md) | 电磁螺线管线圈 | `turns` | 2 项 |
| `micrometer` | [`Micrometer`](micrometer/README.md) | 螺旋测微器（千分尺） | `diameter` | 1 项 |
| `resistance-wire-post` | [`ResistanceWirePost`](resistance-wire-post/README.md) | 电阻丝固定接线立柱 | `color` | 1 项 |
| `bar-magnet` | [`BarMagnet`](bar-magnet/README.md) | 条形磁铁（N / S 极） | `polarity, showLabels` | 2 项 |
| `magnetic-compass` | [`MagneticCompass`](magnetic-compass/README.md) | 小磁针（指南针） | `angle` | 2 项 |
| `copper-wire` | [`CopperWire`](copper-wire/README.md) | 3D 裸铜连接导线 | `points, color, radius` | 3 项 |
| `insulated-wire` | [`InsulatedWire`](insulated-wire/README.md) | 3D 绝缘外皮导线 | `points, color, radius` | 4 项 |
| `circuit-terminal` | [`CircuitTerminal`](circuit-terminal/README.md) | 可点击正负接线柱 | `positive, selected` | 3 项 |
| `binding-post` | [`BindingPost`](binding-post/README.md) | 面板红黑接线柱 | `positive, front` | 3 项 |
| `terminal-block` | [`TerminalBlock`](terminal-block/README.md) | 元器件绝缘接线座 | `width, depth` | 3 项 |
| `electric-heater` | [`ElectricHeater`](electric-heater/README.md) | 家庭大功率电热器 | `powered` | 1 项 |
| `electric-kettle` | [`ElectricKettle`](electric-kettle/README.md) | 家用不锈钢电水壶 | `powered` | 1 项 |
| `desk-lamp` | [`DeskLamp`](desk-lamp/README.md) | 家用照明台灯 | `powered` | 1 项 |
| `electric-fan` | [`ElectricFan`](electric-fan/README.md) | 家用电风扇负载 | `powered` | 1 项 |
| `wall-socket-unit` | [`WallSocketUnit`](wall-socket-unit/README.md) | 墙面插座接线端子 | `at` | 1 项 |
| `resistance-box` | [`ResistanceBox`](resistance-box/README.md) | 电阻箱 | `value, terminals` | 0 项 |
| `multimeter` | [`Multimeter`](multimeter/README.md) | 指针式多用电表 | `value, range, mode` | 0 项 |
| `dry-cell` | [`DryCell`](dry-cell/README.md) | 干电池 | `voltage, showLabel` | 0 项 |
| `battery-holder` | [`BatteryHolder`](battery-holder/README.md) | 电池盒 | `cells` | 0 项 |
| `electromagnet` | [`Electromagnet`](electromagnet/README.md) | 电磁铁 | `turns, powered` | 0 项 |
| `horseshoe-magnet` | [`HorseshoeMagnet`](horseshoe-magnet/README.md) | 蹄形磁铁 | `polarity, showLabels` | 0 项 |
| `electric-motor` | [`ElectricMotor`](electric-motor/README.md) | 电动机原理模型 | `running, speed` | 0 项 |
| `hand-generator` | [`HandGenerator`](hand-generator/README.md) | 手摇发电机 | `running, crank` | 0 项 |
| `electric-bell` | [`ElectricBell`](electric-bell/README.md) | 电铃 | `ringing` | 0 项 |
| `watt-hour-meter` | [`WattHourMeter`](watt-hour-meter/README.md) | 电能表 | `reading, spinning` | 0 项 |
| `fuse-holder` | [`FuseHolder`](fuse-holder/README.md) | 保险丝座 | `blown` | 0 项 |
| `test-pencil` | [`TestPencil`](test-pencil/README.md) | 试电笔 | `glowing` | 0 项 |
| `led-diode` | [`LedDiode`](led-diode/README.md) | 发光二极管 | `lit, color` | 0 项 |
| `parallel-plate-capacitor` | [`ParallelPlateCapacitor`](parallel-plate-capacitor/README.md) | 平行板电容器 | `gap, voltage` | 0 项 |
| `magnetic-field-board` | [`MagneticFieldBoard`](magnetic-field-board/README.md) | 磁场显示板 | `pattern, showFilings` | 0 项 |
| `dpdt-switch` | [`DpdtSwitch`](dpdt-switch/README.md) | 单刀双掷开关 | `position` | 0 项 |
| `galvanometer` | [`Galvanometer`](galvanometer/README.md) | 灵敏电流计 | `value` | 0 项 |
| `electroscope` | [`Electroscope`](electroscope/README.md) | 验电器 | `charge, grounded` | 0 项 |
| `friction-electrification-set` | [`FrictionElectrificationSet`](friction-electrification-set/README.md) | 摩擦起电实验组 | `rubbed` | 0 项 |
| `magdeburg-hemispheres` | [`MagdeburgHemispheres`](magdeburg-hemispheres/README.md) | 马德堡半球 | `separated, pumped` | 0 项 |
| `vacuum-bell-jar` | [`VacuumBellJar`](vacuum-bell-jar/README.md) | 真空罩与抽气机 | `vacuum, ring` | 0 项 |
| `electromagnetic-relay` | [`ElectromagneticRelay`](electromagnetic-relay/README.md) | 电磁继电器 | `energized` | 0 项 |
| `demountable-transformer` | [`DemountableTransformer`](demountable-transformer/README.md) | 可拆变压器 | `ratio, ac` | 0 项 |
| `ampere-force-demo` | [`AmpereForceDemo`](ampere-force-demo/README.md) | 安培力演示仪 | `current, field` | 0 项 |
| `oscilloscope` | [`Oscilloscope`](oscilloscope/README.md) | 示波器 | `amplitude, waveform` | 0 项 |
| `cathode-ray-tube` | [`CathodeRayTube`](cathode-ray-tube/README.md) | 阴极射线管 | `on, deflect` | 0 项 |
| `faraday-cage` | [`FaradayCage`](faraday-cage/README.md) | 静电屏蔽罩 | `covered` | 0 项 |
| `wimshurst-machine` | [`WimshurstMachine`](wimshurst-machine/README.md) | 感应起电机 | `speed, spark` | 0 项 |
| `geiger-counter` | [`GeigerCounter`](geiger-counter/README.md) | 盖革计数器 | `reading, cps` | 0 项 |
| `data-logger` | [`DataLogger`](data-logger/README.md) | 数据采集器 | `channels, display` | 0 项 |

### 力学与测量（60 个）

| 目录 id | 导出组件 | 中文名称 | 核心属性 | 复用/关联 |
|---|---|---|---|---|
| `spring-dynamometer` | [`SpringDynamometer`](spring-dynamometer/README.md) | 弹簧测力计 | `value, max` | 17 项 |
| `dynamometer-hook` | [`DynamometerHook`](dynamometer-hook/README.md) | 水平拉力测力计挂钩头 | `value, max, direction` | 5 项 |
| `scale-ruler` | [`ScaleRuler`](scale-ruler/README.md) | 毫米/厘米刻度直尺 | `length, max, unit, vertical, reverse` | 42 项 |
| `metric-rail-scale` | [`MetricRailScale`](metric-rail-scale/README.md) | 导轨游标标尺 | `zero, length, max, y, z, pointer` | 4 项 |
| `pan-balance` | [`PanBalance`](pan-balance/README.md) | 托盘天平 | `mass, weights, rider` | 1 项 |
| `balance-dial-scale` | [`BalanceDialScale`](balance-dial-scale/README.md) | 天平分度盘/游码标尺板 | `dial` | 1 项 |
| `brass-weight` | [`BrassWeight`](brass-weight/README.md) | 金属砝码 | `grams, scale` | 18 项 |
| `hooked-weights` | [`HookedWeights`](hooked-weights/README.md) | 金属钩码串 | `count` | 1 项 |
| `stacked-weight` | [`StackedWeight`](stacked-weight/README.md) | 方形/叠放配重砝码块 | `top, grams` | 4 项 |
| `pulley` | [`Pulley`](pulley/README.md) | 滑轮组件（定/动滑轮） | `angle, horizontal, moving` | 3 项 |
| `pendulum-bob-assembly` | [`PendulumBobAssembly`](pendulum-bob-assembly/README.md) | 单摆摆球与摆线组件 | `length, angle, guide, showBob` | 1 项 |
| `lever-beam` | [`LeverBeam`](lever-beam/README.md) | 带刻度杠杆横梁 | `leftMass, rightMass, leftArm, rightArm, tilt` | 1 项 |
| `dynamics-cart` | [`DynamicsCart`](dynamics-cart/README.md) | 力学滑轨小车 | `fan, angle, weights, flag, travel` | 3 项 |
| `wheeled-cart` | [`WheeledCart`](wheeled-cart/README.md) | 四轮摩擦实验小车 | `length, width, wheelRadius, deck` | 2 项 |
| `tilted-ramp` | [`TiltedRamp`](tilted-ramp/README.md) | 可倾角斜面轨道 | `angle` | 3 项 |
| `ticker-timer` | [`TickerTimer`](ticker-timer/README.md) | 电磁打点计时器与纸带 | `points` | 1 项 |
| `paper-tape` | [`PaperTape`](paper-tape/README.md) | 打点计时器纸带点迹 | `points, end` | 1 项 |
| `barometer-tube` | [`BarometerTube`](barometer-tube/README.md) | 托里拆利水银柱液柱管 | `length, angle` | 1 项 |
| `retort-stand` | [`RetortStand`](retort-stand/README.md) | 物理通用铁架台 | `height, arm` | 9 项 |
| `support-base` | [`SupportBase`](support-base/README.md) | 器材防滑支座 | `width` | 2 项 |
| `support-bracket` | [`SupportBracket`](support-bracket/README.md) | 导轨立柱卡扣架 | `front` | 7 项 |
| `knob-wheel` | [`KnobWheel`](knob-wheel/README.md) | 滚花刻度旋钮 | `color, radius, axis, index` | 3 项 |
| `maxwell-flywheel` | [`MaxwellFlywheel`](maxwell-flywheel/README.md) | 滚摆金属飞轮转子 | `radius, axle` | 1 项 |
| `projectile-launcher` | [`ProjectileLauncher`](projectile-launcher/README.md) | 平抛与自由落体电磁释放架 | `height, ready` | 1 项 |
| `galileo-ramp` | [`GalileoRamp`](galileo-ramp/README.md) | 伽利略光滑曲面斜面滑道 | `width, thickness` | 1 项 |
| `one-way-check-valve` | [`OneWayCheckValve`](one-way-check-valve/README.md) | 抽水机铜制单向活门阀门 | `radius, flap` | 1 项 |
| `pulley-sheave-pair` | [`PulleySheavePair`](pulley-sheave-pair/README.md) | 双框滚轮定/动滑轮 | `angle, moving` | 1 项 |
| `pulley-yoke-frame` | [`PulleyYokeFrame`](pulley-yoke-frame/README.md) | 滑轮组 U 形穿线挂架 | `up` | 1 项 |
| `perforated-pressure-column` | [`PerforatedPressureColumn`](perforated-pressure-column/README.md) | 侧壁三孔液体压强实验圆筒 | `holes` | 1 项 |
| `deformable-pressure-sponge` | [`DeformablePressureSponge`](deformable-pressure-sponge/README.md) | 压强形变模拟海绵台 | `depth, footprint` | 1 项 |
| `u-tube-pressure-probe` | [`UTubePressureProbe`](u-tube-pressure-probe/README.md) | 液体压强金属膜盒探头 | `orientation` | 1 项 |
| `overflow-cup` | [`OverflowCup`](overflow-cup/README.md) | 阿基米德玻璃溢水杯 | `level, width, height` | 1 项 |
| `vernier-caliper` | [`VernierCaliper`](vernier-caliper/README.md) | 游标卡尺 | `reading` | 0 项 |
| `stopwatch` | [`Stopwatch`](stopwatch/README.md) | 机械秒表 | `seconds` | 0 项 |
| `photogate` | [`Photogate`](photogate/README.md) | 光电门 | `blocked` | 0 项 |
| `spark-timer` | [`SparkTimer`](spark-timer/README.md) | 电火花计时器 | `dots` | 0 项 |
| `hydrometer` | [`Hydrometer`](hydrometer/README.md) | 密度计 | `density` | 0 项 |
| `measuring-cup` | [`MeasuringCup`](measuring-cup/README.md) | 量杯 | `fill` | 0 项 |
| `plumb-bob` | [`PlumbBob`](plumb-bob/README.md) | 重垂线 | `angle` | 0 项 |
| `air-track` | [`AirTrack`](air-track/README.md) | 气垫导轨 | `tilt, gliderAt` | 0 项 |
| `spring-oscillator` | [`SpringOscillator`](spring-oscillator/README.md) | 弹簧振子 | `stretch` | 0 项 |
| `tuning-fork` | [`TuningFork`](tuning-fork/README.md) | 音叉 | `ringing` | 0 项 |
| `newton-tube` | [`NewtonTube`](newton-tube/README.md) | 牛顿管 | `vacuum, inverted` | 0 项 |
| `communicating-vessels` | [`CommunicatingVessels`](communicating-vessels/README.md) | 连通器 | `level` | 0 项 |
| `u-tube-manometer` | [`UTubeManometer`](u-tube-manometer/README.md) | U 形压强计 | `delta` | 0 项 |
| `force-sensor` | [`ForceSensor`](force-sensor/README.md) | 数字力传感器 | `value` | 0 项 |
| `physical-balance` | [`PhysicalBalance`](physical-balance/README.md) | 物理天平 | `mass, balanced` | 0 项 |
| `calorimeter` | [`Calorimeter`](calorimeter/README.md) | 量热器 | `level, temperature` | 0 项 |
| `fire-syringe` | [`FireSyringe`](fire-syringe/README.md) | 压缩空气点火仪 | `compressed, fired` | 0 项 |
| `combustion-engine-model` | [`CombustionEngineModel`](combustion-engine-model/README.md) | 汽油机模型 | `angle, running` | 0 项 |
| `wheel-axle` | [`WheelAxle`](wheel-axle/README.md) | 轮轴 | `ratio, load` | 0 项 |
| `suction-cup` | [`SuctionCup`](suction-cup/README.md) | 吸盘 | `attached, load` | 0 项 |
| `centripetal-force-demo` | [`CentripetalForceDemo`](centripetal-force-demo/README.md) | 向心力演示器 | `speed, radius` | 0 项 |
| `projectile-ramp` | [`ProjectileRamp`](projectile-ramp/README.md) | 平抛运动实验器 | `height, ballAt` | 0 项 |
| `submarine-model` | [`SubmarineModel`](submarine-model/README.md) | 潜水艇模型 | `depth, blowing` | 0 项 |
| `piston-pump` | [`PistonPump`](piston-pump/README.md) | 活塞式抽水机 | `angle, running` | 0 项 |
| `clinical-thermometer` | [`ClinicalThermometer`](clinical-thermometer/README.md) | 体温计 | `temperature` | 0 项 |
| `digital-sensor` | [`DigitalSensor`](digital-sensor/README.md) | 数字传感器 | `kind, value` | 0 项 |
| `resonance-pendulum` | [`ResonancePendulum`](resonance-pendulum/README.md) | 受迫振动和共振摆 | `bobs, driveAmplitude` | 0 项 |
| `barometer` | [`Barometer`](barometer/README.md) | 空盒气压计 | `pressure` | 0 项 |

### 光学仪器（29 个）

| 目录 id | 导出组件 | 中文名称 | 核心属性 | 复用/关联 |
|---|---|---|---|---|
| `convex-lens` | [`ConvexLens`](convex-lens/README.md) | 双凸玻璃透镜与镜架 | `at` | 1 项 |
| `optical-bench` | [`OpticalBench`](optical-bench/README.md) | 光学光具座导轨 | `at` | 1 项 |
| `optical-candle` | [`OpticalCandle`](optical-candle/README.md) | 光学实验烛台与蜡烛 | `at` | 1 项 |
| `optical-flame` | [`OpticalFlame`](optical-flame/README.md) | 光学动态烛焰与光晕 | `at` | 1 项 |
| `brass-optical-stand` | [`BrassOpticalStand`](brass-optical-stand/README.md) | 黄铜光学立柱滑块支架 | `top` | 1 项 |
| `point-light-candle` | [`PointLightCandle`](point-light-candle/README.md) | 针孔/折射点光源蜡烛 | `height` | 0 项 |
| `plane-mirror` | [`PlaneMirror`](plane-mirror/README.md) | 半透平面玻璃镜 | `at` | 2 项 |
| `triangular-prism` | [`TriangularPrism`](triangular-prism/README.md) | 光学等边三棱镜与载物台 | `ior` | 1 项 |
| `laser-source-box` | [`LaserSourceBox`](laser-source-box/README.md) | 光学单色激光准直光源 | `color` | 1 项 |
| `optical-screen` | [`OpticalScreen`](optical-screen/README.md) | 光学白毛玻璃接收光屏 | `at` | 2 项 |
| `double-slit-screen` | [`DoubleSlitScreen`](double-slit-screen/README.md) | 双缝干涉狭缝光阑 | `separation` | 1 项 |
| `interference-fringe-plate` | [`InterferenceFringePlate`](interference-fringe-plate/README.md) | 双缝干涉明暗条纹光屏 | `spacing, color` | 1 项 |
| `optical-slide-holder` | [`OpticalSlideHolder`](optical-slide-holder/README.md) | 光具座滚花滑块底座 | `at` | 1 项 |
| `concave-lens` | [`ConcaveLens`](concave-lens/README.md) | 凹透镜 | `focal, showHolder` | 0 项 |
| `concave-mirror` | [`ConcaveMirror`](concave-mirror/README.md) | 凹面镜 | `curvature` | 0 项 |
| `convex-mirror` | [`ConvexMirror`](convex-mirror/README.md) | 凸面镜 | `curvature` | 0 项 |
| `glass-block` | [`GlassBlock`](glass-block/README.md) | 玻璃砖 | `ior, beam` | 0 项 |
| `semicircular-glass` | [`SemicircularGlass`](semicircular-glass/README.md) | 半圆玻璃砖 | `angle` | 0 项 |
| `color-filter` | [`ColorFilter`](color-filter/README.md) | 滤光片 | `color, showHolder` | 0 项 |
| `polarizer-pair` | [`PolarizerPair`](polarizer-pair/README.md) | 偏振片组 | `angle` | 0 项 |
| `optical-microscope` | [`OpticalMicroscope`](optical-microscope/README.md) | 单目显微镜 | `focus, magnification` | 0 项 |
| `telescope` | [`Telescope`](telescope/README.md) | 天文望远镜 | `tilt` | 0 项 |
| `pinhole-camera` | [`PinholeCamera`](pinhole-camera/README.md) | 小孔成像装置 | `holeSize, distance` | 0 项 |
| `diffraction-grating` | [`DiffractionGrating`](diffraction-grating/README.md) | 衍射光栅 | `linesPerMm` | 0 项 |
| `camera-model` | [`CameraModel`](camera-model/README.md) | 照相机模型 | `focus, aperture` | 0 项 |
| `projector-model` | [`ProjectorModel`](projector-model/README.md) | 投影仪模型 | `distance, on` | 0 项 |
| `spectrometer` | [`Spectrometer`](spectrometer/README.md) | 分光计 | `angle` | 0 项 |
| `oil-film-tray` | [`OilFilmTray`](oil-film-tray/README.md) | 油膜法实验盘 | `spread, dropped` | 0 项 |
| `photoelectric-effect-demo` | [`PhotoelectricEffectDemo`](photoelectric-effect-demo/README.md) | 光电效应实验装置 | `uvOn, zincCharged` | 0 项 |

### 化学器皿与加热（85 个）

| 目录 id | 导出组件 | 中文名称 | 核心属性 | 复用/关联 |
|---|---|---|---|---|
| `alcohol-lamp` | [`AlcoholLamp`](alcohol-lamp/README.md) | 酒精灯 | `on` | 6 项 |
| `flame` | [`Flame`](flame/README.md) | 三层发光动态火焰 | `on, size` | 15 项 |
| `hot-plate-heater` | [`HotPlateHeater`](hot-plate-heater/README.md) | 控温电热板加热台 | `on` | 6 项 |
| `glass-vessel` | [`GlassVessel`](glass-vessel/README.md) | 玻璃反应容器 / 烧杯 | `radius, height, closedTop` | 38 项 |
| `conical-flask` | [`ConicalFlask`](conical-flask/README.md) | 锥形瓶 | `fill, color` | 8 项 |
| `distillation-flask` | [`DistillationFlask`](distillation-flask/README.md) | 圆底蒸馏烧瓶 | `fill` | 2 项 |
| `gas-jar` | [`GasJar`](gas-jar/README.md) | 集气瓶与毛玻璃片 | `radius, fill, color` | 3 项 |
| `reaction-beaker` | [`ReactionBeaker`](reaction-beaker/README.md) | 敞口实验烧杯 | `fill, color` | 6 项 |
| `glass-tank` | [`GlassTank`](glass-tank/README.md) | 透明玻璃水槽 | `width, height, depth, level` | 4 项 |
| `graduated-cylinder` | [`GraduatedCylinder`](graduated-cylinder/README.md) | 带刻度量筒 / 集气筒 | `radius, height, capacity, inverted` | 8 项 |
| `graduated-syringe` | [`GraduatedSyringe`](graduated-syringe/README.md) | 定量注射器（300 mL） | `volume, capacity` | 5 项 |
| `liebig-condenser` | [`LiebigCondenser`](liebig-condenser/README.md) | 直形玻璃冷凝管 | `from, to, cooling` | 1 项 |
| `thermometer` | [`Thermometer`](thermometer/README.md) | 玻璃水银温度计 | `sensor, top` | 1 项 |
| `dropper-pipette` | [`DropperPipette`](dropper-pipette/README.md) | 胶头滴管 | `at` | 9 项 |
| `glass-tube` | [`GlassTube`](glass-tube/README.md) | 弯曲玻璃导气管 | `points, radius, color` | 25 项 |
| `glass-siphon-tube` | [`GlassSiphonTube`](glass-siphon-tube/README.md) | 玻璃/注水虹吸弯管 | `points, radius, glass, water` | 3 项 |
| `rubber-stopper` | [`RubberStopper`](rubber-stopper/README.md) | 梯形单/双孔橡胶塞 | `radius, height` | 23 项 |
| `reagent-bottle` | [`ReagentBottle`](reagent-bottle/README.md) | 磨口试剂瓶 | `text, color` | 25 项 |
| `chem-stand` | [`ChemStand`](chem-stand/README.md) | 化学铁架台与铁夹 | `height, clampAt, arm` | 30 项 |
| `test-tube-clamp` | [`TestTubeClamp`](test-tube-clamp/README.md) | 金属试管夹 / 十字夹 | `width` | 30 项 |
| `wire-gauze-ring` | [`WireGauzeRing`](wire-gauze-ring/README.md) | 石棉网与加热金属垫圈 | `radius` | 2 项 |
| `sublimation-dish` | [`SublimationDish`](sublimation-dish/README.md) | 冰水冷凝皿（蒸发皿盖） | `ice` | 1 项 |
| `electronic-balance` | [`ElectronicBalance`](electronic-balance/README.md) | 精密电子天平 | `grams` | 1 项 |
| `liquid-fill` | [`LiquidFill`](liquid-fill/README.md) | 动态变化溶液柱 | `radius, height, fill, color` | 32 项 |
| `solid-heap` | [`SolidHeap`](solid-heap/README.md) | 固体粉末 / 晶体颗粒堆 | `radius, color, amount` | 22 项 |
| `solid-reagent-sample` | [`SolidReagentSample`](solid-reagent-sample/README.md) | 块状固体药品（锌粒/碳/硫） | `kind, visible, scale` | 5 项 |
| `particle-cloud` | [`ParticleCloud`](particle-cloud/README.md) | 气泡 / 烟雾 / 火星动态粒子 | `count, color, height, radius, kind` | 24 项 |
| `gas-diffusion-cloud` | [`GasDiffusionCloud`](gas-diffusion-cloud/README.md) | 有色气体扩散粒子云 | `amount, color, height, radius` | 3 项 |
| `vapor-stream` | [`VaporStream`](vapor-stream/README.md) | 蒸馏蒸气定向流动微粒 | `from, to, active, count` | 2 项 |
| `drainage-gas-collector` | [`DrainageGasCollector`](drainage-gas-collector/README.md) | 排水集气装置 | `volume, active` | 1 项 |
| `soap-foam-column` | [`SoapFoamColumn`](soap-foam-column/README.md) | 软硬水鉴别皂液泡沫簇 | `amount` | 1 项 |
| `molecule-ball-cluster` | [`MoleculeBallCluster`](molecule-ball-cluster/README.md) | 化学球棍分子原子簇 | `atoms, scale` | 1 项 |
| `test-tube` | [`TestTube`](test-tube/README.md) | 试管 | `size, fill, color` | 0 项 |
| `test-tube-rack` | [`TestTubeRack`](test-tube-rack/README.md) | 试管架 | `tubes` | 0 项 |
| `funnel` | [`Funnel`](funnel/README.md) | 普通漏斗 | `radius` | 0 项 |
| `thistle-funnel` | [`ThistleFunnel`](thistle-funnel/README.md) | 长颈漏斗 | `length` | 0 项 |
| `separatory-funnel` | [`SeparatoryFunnel`](separatory-funnel/README.md) | 分液漏斗 | `layer` | 0 项 |
| `evaporating-dish` | [`EvaporatingDish`](evaporating-dish/README.md) | 蒸发皿 | `fill` | 0 项 |
| `crucible` | [`Crucible`](crucible/README.md) | 坩埚 | `covered` | 0 项 |
| `crucible-tongs` | [`CrucibleTongs`](crucible-tongs/README.md) | 坩埚钳 | `open` | 0 项 |
| `glass-rod` | [`GlassRod`](glass-rod/README.md) | 玻璃棒 | `length` | 0 项 |
| `spatula` | [`Spatula`](spatula/README.md) | 药匙 | `at` | 0 项 |
| `mortar-pestle` | [`MortarPestle`](mortar-pestle/README.md) | 研钵 | `grind` | 0 项 |
| `watch-glass` | [`WatchGlass`](watch-glass/README.md) | 表面皿 | `radius` | 0 项 |
| `petri-dish` | [`PetriDish`](petri-dish/README.md) | 培养皿 | `covered, fill` | 0 项 |
| `volumetric-flask` | [`VolumetricFlask`](volumetric-flask/README.md) | 容量瓶 | `volume, fill` | 0 项 |
| `burette` | [`Burette`](burette/README.md) | 酸式滴定管 | `reading` | 0 项 |
| `pipette` | [`Pipette`](pipette/README.md) | 移液管 | `volume` | 0 项 |
| `wash-bottle` | [`WashBottle`](wash-bottle/README.md) | 洗瓶 | `fill, squeeze` | 0 项 |
| `gas-washing-bottle` | [`GasWashingBottle`](gas-washing-bottle/README.md) | 洗气瓶 | `fill` | 0 项 |
| `drying-tube` | [`DryingTube`](drying-tube/README.md) | 干燥管 | `granules` | 0 项 |
| `u-tube` | [`UTube`](u-tube/README.md) | U 形管 | `delta` | 0 项 |
| `tripod` | [`Tripod`](tripod/README.md) | 三脚架 | `height` | 0 项 |
| `clay-triangle` | [`ClayTriangle`](clay-triangle/README.md) | 泥三角 | `at` | 0 项 |
| `combustion-spoon` | [`CombustionSpoon`](combustion-spoon/README.md) | 燃烧匙 | `content` | 0 项 |
| `ph-meter` | [`PhMeter`](ph-meter/README.md) | pH 计 | `value` | 0 项 |
| `flat-bottom-flask` | [`FlatBottomFlask`](flat-bottom-flask/README.md) | 平底烧瓶 | `fill` | 0 项 |
| `three-neck-flask` | [`ThreeNeckFlask`](three-neck-flask/README.md) | 三口烧瓶 | `fill` | 0 项 |
| `wide-mouth-bottle` | [`WideMouthBottle`](wide-mouth-bottle/README.md) | 广口瓶 | `fill` | 0 项 |
| `dropping-bottle` | [`DroppingBottle`](dropping-bottle/README.md) | 滴瓶 | `fill` | 0 项 |
| `kipp-generator` | [`KippGenerator`](kipp-generator/README.md) | 启普发生器 | `valve` | 0 项 |
| `alcohol-blowtorch` | [`AlcoholBlowtorch`](alcohol-blowtorch/README.md) | 酒精喷灯 | `on, flameSize` | 0 项 |
| `buchner-funnel` | [`BuchnerFunnel`](buchner-funnel/README.md) | 布氏漏斗 | `at` | 0 项 |
| `suction-flask` | [`SuctionFlask`](suction-flask/README.md) | 抽滤瓶 | `fill` | 0 项 |
| `desiccator` | [`Desiccator`](desiccator/README.md) | 干燥器 | `covered` | 0 项 |
| `salt-bridge` | [`SaltBridge`](salt-bridge/README.md) | 盐桥 | `at` | 0 项 |
| `electrolysis-cell` | [`ElectrolysisCell`](electrolysis-cell/README.md) | 电解槽 | `powered, level` | 0 项 |
| `galvanic-cell` | [`GalvanicCell`](galvanic-cell/README.md) | 原电池装置 | `connected` | 0 项 |
| `test-tube-brush` | [`TestTubeBrush`](test-tube-brush/README.md) | 试管刷 | `at` | 0 项 |
| `spot-plate` | [`SpotPlate`](spot-plate/README.md) | 点滴板 | `drops` | 0 项 |
| `iron-ring` | [`IronRing`](iron-ring/README.md) | 铁圈 | `radius` | 0 项 |
| `pipette-pump` | [`PipettePump`](pipette-pump/README.md) | 洗耳球 | `at` | 0 项 |
| `funnel-rack` | [`FunnelRack`](funnel-rack/README.md) | 漏斗架 | `rings` | 0 项 |
| `cork-borer` | [`CorkBorer`](cork-borer/README.md) | 打孔器 | `at` | 0 项 |
| `filter-paper` | [`FilterPaper`](filter-paper/README.md) | 滤纸 | `count, folded, radius` | 0 项 |
| `delivery-adapter` | [`DeliveryAdapter`](delivery-adapter/README.md) | 牛角管 | `length, bendAngle, radius` | 0 项 |
| `rubber-tubing` | [`RubberTubing`](rubber-tubing/README.md) | 乳胶管 | `length, color` | 0 项 |
| `pinch-clamp` | [`PinchClamp`](pinch-clamp/README.md) | 止水夹 | `closed` | 0 项 |
| `platinum-wire` | [`PlatinumWire`](platinum-wire/README.md) | 铂丝 | `length, rodLength, loop` | 0 项 |
| `safety-goggles` | [`SafetyGoggles`](safety-goggles/README.md) | 护目镜 | `vents` | 0 项 |
| `lab-coat` | [`LabCoat`](lab-coat/README.md) | 实验服 | `at` | 0 项 |
| `protective-gloves` | [`ProtectiveGloves`](protective-gloves/README.md) | 防护手套 | `at` | 0 项 |
| `eyewash-station` | [`EyewashStation`](eyewash-station/README.md) | 洗眼器 | `flowOn` | 0 项 |
| `fire-extinguisher` | [`FireExtinguisher`](fire-extinguisher/README.md) | 灭火器 | `pressurized` | 0 项 |
| `first-aid-kit` | [`FirstAidKit`](first-aid-kit/README.md) | 急救箱 | `lidOpen` | 0 项 |

### 生物解剖与显微模型（44 个）

| 目录 id | 导出组件 | 中文名称 | 核心属性 | 复用/关联 |
|---|---|---|---|---|
| `plant-cell-model` | [`PlantCellModel`](plant-cell-model/README.md) | 植物细胞三维剖面模型 | `spread, part` | 1 项 |
| `animal-cell-model` | [`AnimalCellModel`](animal-cell-model/README.md) | 动物细胞三维剖面模型 | `spread, part` | 1 项 |
| `mitosis-chromosome-stage` | [`MitosisChromosomeStage`](mitosis-chromosome-stage/README.md) | 有丝分裂染色体动态阶段模型 | `stage` | 1 项 |
| `meiosis-chromosome-stage` | [`MeiosisChromosomeStage`](meiosis-chromosome-stage/README.md) | 减数分裂四分体染色体模型 | `stage` | 1 项 |
| `stained-leaf-specimen` | [`StainedLeafSpecimen`](stained-leaf-specimen/README.md) | 光合作用淀粉碘染叶片样本 | `color, covered, stained, positive` | 1 项 |
| `bio-vessel-mesh` | [`BioVesselMesh`](bio-vessel-mesh/README.md) | 生物解剖组织着色单元 | `kind, transparent` | 14 项 |
| `lung-bell-jar-model` | [`LungBellJarModel`](lung-bell-jar-model/README.md) | 钟罩玻璃肺通气与膈肌运动装置 | `pull` | 1 项 |
| `bio-heart-model` | [`BioHeartModel`](bio-heart-model/README.md) | 人类心脏四腔立体解剖模型 | `spread, part` | 1 项 |
| `bio-eye-model` | [`BioEyeModel`](bio-eye-model/README.md) | 人类眼球与晶状体成像模型 | `spread, part, eyeNear` | 1 项 |
| `bio-ear-model` | [`BioEarModel`](bio-ear-model/README.md) | 人耳外/中/内耳与耳蜗模型 | `spread, part` | 1 项 |
| `bio-kidney-model` | [`BioKidneyModel`](bio-kidney-model/README.md) | 肾脏与肾单位立体解剖模型 | `spread, part` | 1 项 |
| `bio-joint-model` | [`BioJointModel`](bio-joint-model/README.md) | 膝关节软骨与韧带解剖模型 | `spread, angle, part` | 1 项 |
| `bio-flower-model` | [`BioFlowerModel`](bio-flower-model/README.md) | 桃花完全花立体解剖模型 | `spread, part` | 1 项 |
| `bio-root-tip-model` | [`BioRootTipModel`](bio-root-tip-model/README.md) | 植物根尖四分区立体模型 | `spread, part` | 1 项 |
| `bio-leaf-structure-model` | [`BioLeafStructureModel`](bio-leaf-structure-model/README.md) | 叶片表皮气孔与叶肉剖面模型 | `spread, part` | 1 项 |
| `bio-prokaryote-model` | [`BioProkaryoteModel`](bio-prokaryote-model/README.md) | 原核细菌细胞立体模型 | `spread, part` | 1 项 |
| `bio-membrane-model` | [`BioMembraneModel`](bio-membrane-model/README.md) | 细胞膜磷脂双分子层流动镶嵌模型 | `position, part` | 1 项 |
| `bio-pcr-cycler` | [`BioPCRCycler`](bio-pcr-cycler/README.md) | PCR 热循环仪与 DNA 扩增模型 | `stage, cycles, primers` | 1 项 |
| `bio-dna-model` | [`BioDNAModel`](bio-dna-model/README.md) | DNA 双螺旋半保留复制分子模型 | `stage` | 1 项 |
| `bio-ribosome-translation` | [`BioRibosomeTranslation`](bio-ribosome-translation/README.md) | 核糖体 mRNA 蛋白质翻译复合体 | `stage, codon` | 1 项 |
| `chromatography-jar-setup` | [`ChromatographyJarSetup`](chromatography-jar-setup/README.md) | 绿叶色素纸层析分离缸装置 | `stage, submerged` | 1 项 |
| `stereo-microscope` | [`StereoMicroscope`](stereo-microscope/README.md) | 体视显微镜 | `focus, light` | 0 项 |
| `glass-slide` | [`GlassSlide`](glass-slide/README.md) | 载玻片与盖玻片 | `specimen, coverslip` | 0 项 |
| `dissecting-tray` | [`DissectingTray`](dissecting-tray/README.md) | 解剖盘 | `at` | 0 项 |
| `dissecting-kit` | [`DissectingKit`](dissecting-kit/README.md) | 解剖器械 | `at` | 0 项 |
| `magnifier` | [`Magnifier`](magnifier/README.md) | 放大镜 | `tilt` | 0 项 |
| `hemocytometer` | [`Hemocytometer`](hemocytometer/README.md) | 血细胞计数板 | `grid` | 0 项 |
| `water-bath` | [`WaterBath`](water-bath/README.md) | 恒温水浴锅 | `temperature` | 0 项 |
| `incubator` | [`Incubator`](incubator/README.md) | 恒温培养箱 | `open, shelves` | 0 项 |
| `photosynthesis-demo` | [`PhotosynthesisDemo`](photosynthesis-demo/README.md) | 光合作用演示器 | `lightOn, oxygenRate` | 0 项 |
| `transpiration-demo` | [`TranspirationDemo`](transpiration-demo/README.md) | 蒸腾作用演示器 | `transpired` | 0 项 |
| `inoculating-loop` | [`InoculatingLoop`](inoculating-loop/README.md) | 接种环 | `loopOpen` | 0 项 |
| `autoclave` | [`Autoclave`](autoclave/README.md) | 高压蒸汽灭菌锅 | `pressure` | 0 项 |
| `laminar-flow-cabinet` | [`LaminarFlowCabinet`](laminar-flow-cabinet/README.md) | 超净工作台 | `fanOn` | 0 项 |
| `ecosystem-bottle` | [`EcosystemBottle`](ecosystem-bottle/README.md) | 生态缸 | `sealed` | 0 项 |
| `quadrat-frame` | [`QuadratFrame`](quadrat-frame/README.md) | 样方框 | `size` | 0 项 |
| `segregation-ratio-kit` | [`SegregationRatioKit`](segregation-ratio-kit/README.md) | 性状分离比模拟实验装置 | `ballCount, tilt` | 0 项 |
| `bio-skeleton-model` | [`BioSkeletonModel`](bio-skeleton-model/README.md) | 人体骨骼模型 | `at` | 0 项 |
| `bio-torso-model` | [`BioTorsoModel`](bio-torso-model/README.md) | 人体半身解剖模型 | `organs` | 0 项 |
| `bio-seed-model` | [`BioSeedModel`](bio-seed-model/README.md) | 种子结构模型 | `cutaway` | 0 项 |
| `bio-virus-model` | [`BioVirusModel`](bio-virus-model/README.md) | 病毒模型 | `at` | 0 项 |
| `bio-prepared-slides` | [`BioPreparedSlides`](bio-prepared-slides/README.md) | 生物玻片标本套装 | `shown` | 0 项 |
| `insect-life-specimen` | [`InsectLifeSpecimen`](insect-life-specimen/README.md) | 昆虫生活史标本 | `stage` | 0 项 |
| `vertebrate-skeleton-specimen` | [`VertebrateSkeletonSpecimen`](vertebrate-skeleton-specimen/README.md) | 脊椎动物骨骼标本 | `animal` | 0 项 |

### 地理天体与地形模型（44 个）

| 目录 id | 导出组件 | 中文名称 | 核心属性 | 复用/关联 |
|---|---|---|---|---|
| `earth-globe` | [`EarthGlobe`](earth-globe/README.md) | 昼夜晨昏线 3D 地球仪球体 | `radius, light, daylit` | 3 项 |
| `graticule-globe` | [`GraticuleGlobe`](graticule-globe/README.md) | 经纬网球壳框架（含赤道与南北回归线） | `radius, full` | 2 项 |
| `geo-pin-marker` | [`GeoPinMarker`](geo-pin-marker/README.md) | 地球表面经纬度追踪线圈 | `lat, lon, radius` | 1 项 |
| `sun-sphere` | [`SunSphere`](sun-sphere/README.md) | 米粒组织与日冕 3D 太阳模型 | `size` | 2 项 |
| `moon-sphere` | [`MoonSphere`](moon-sphere/README.md) | 高分辨率月相 3D 月球模型 | `radius, light, observer` | 1 项 |
| `wind-flow-arrows` | [`WindFlowArrows`](wind-flow-arrows/README.md) | 立体大气环流 / 洋流动态箭头场 | `scale, routes` | 3 项 |
| `coastal-water-plane` | [`CoastalWaterPlane`](coastal-water-plane/README.md) | 海岸地形与动态波浪海面模型 | `coast, daylight` | 1 项 |
| `terrain-block` | [`TerrainBlock`](terrain-block/README.md) | 地质剖面底层方基座 | `width, depth, top, thickness, color` | 10 项 |
| `landform-terrain-mesh` | [`LandformTerrainMesh`](landform-terrain-mesh/README.md) | 连续函数山地地形地貌块 | `shade` | 2 项 |
| `contour-topography-model` | [`ContourTopographyModel`](contour-topography-model/README.md) | 等高线山体与地形剖切模型 | `level, transect` | 1 项 |
| `plate-tectonics-model` | [`PlateTectonicsModel`](plate-tectonics-model/README.md) | 板块俯冲碰撞与地震火山带模型 | `mode, amount` | 1 项 |
| `folds-faults-model` | [`FoldsFaultsModel`](folds-faults-model/README.md) | 褶皱背斜/向斜与断层地质模型 | `mode, intensity` | 1 项 |
| `alluvial-fan-model` | [`AlluvialFanModel`](alluvial-fan-model/README.md) | 山前冲积扇河谷沉积地貌模型 | `supply, slope` | 1 项 |
| `sun-earth-moon` | [`SunEarthMoon`](sun-earth-moon/README.md) | 三球仪 | `phase` | 0 项 |
| `solar-system` | [`SolarSystem`](solar-system/README.md) | 太阳系模型 | `spread` | 0 项 |
| `water-cycle` | [`WaterCycle`](water-cycle/README.md) | 水循环模型 | `rain` | 0 项 |
| `volcano` | [`Volcano`](volcano/README.md) | 火山模型 | `eruption` | 0 项 |
| `seismograph` | [`Seismograph`](seismograph/README.md) | 地震仪 | `swing` | 0 项 |
| `celestial-globe` | [`CelestialGlobe`](celestial-globe/README.md) | 天球仪 | `tilt` | 0 项 |
| `sundial` | [`Sundial`](sundial/README.md) | 日晷仪 | `shadowAngle` | 0 项 |
| `planisphere` | [`Planisphere`](planisphere/README.md) | 活动星盘 | `rotationHour` | 0 项 |
| `digital-globe` | [`DigitalGlobe`](digital-globe/README.md) | 多媒体球幕投影演示仪 | `displayMode` | 0 项 |
| `stevenson-screen` | [`StevensonScreen`](stevenson-screen/README.md) | 百叶箱 | `doorOpen` | 0 项 |
| `wet-dry-bulb-thermometer` | [`WetDryBulbThermometer`](wet-dry-bulb-thermometer/README.md) | 干湿球温度表 | `dryTemp, wetTemp` | 0 项 |
| `rain-gauge` | [`RainGauge`](rain-gauge/README.md) | 雨量筒 | `rainfall` | 0 项 |
| `anemometer` | [`Anemometer`](anemometer/README.md) | 风向风速仪 | `windSpeed, windDir` | 0 项 |
| `weather-station` | [`WeatherStation`](weather-station/README.md) | 校园自动气象观测系统 | `online, windSpeed, windDir` | 0 项 |
| `earthquake-demo-model` | [`EarthquakeDemoModel`](earthquake-demo-model/README.md) | 地震演示模型 | `offset` | 0 项 |
| `fluvial-landform-model` | [`FluvialLandformModel`](fluvial-landform-model/README.md) | 流水地貌模型 | `stage` | 0 项 |
| `karst-landform-model` | [`KarstLandformModel`](karst-landform-model/README.md) | 喀斯特地貌模型 | `cut` | 0 项 |
| `aeolian-landform-model` | [`AeolianLandformModel`](aeolian-landform-model/README.md) | 风蚀地貌模型 | `windDir` | 0 项 |
| `glacial-landform-model` | [`GlacialLandformModel`](glacial-landform-model/README.md) | 冰川地貌模型 | `at` | 0 项 |
| `five-landform-model` | [`FiveLandformModel`](five-landform-model/README.md) | 五种地形模型 | `at` | 0 项 |
| `earth-interior-model` | [`EarthInteriorModel`](earth-interior-model/README.md) | 地球内部构造模型 | `cut` | 0 项 |
| `rock-mineral-specimens` | [`RockMineralSpecimens`](rock-mineral-specimens/README.md) | 岩石矿物标本 | `at` | 0 项 |
| `fossil-specimens` | [`FossilSpecimens`](fossil-specimens/README.md) | 化石标本 | `at` | 0 项 |
| `soil-specimens` | [`SoilSpecimens`](soil-specimens/README.md) | 土壤标本 | `at` | 0 项 |
| `geological-compass` | [`GeologicalCompass`](geological-compass/README.md) | 地质罗盘 | `lidOpen, needle` | 0 项 |
| `geological-hammer` | [`GeologicalHammer`](geological-hammer/README.md) | 地质锤 | `style` | 0 项 |
| `china-relief-map` | [`ChinaReliefMap`](china-relief-map/README.md) | 中国立体地形模型 | `region` | 0 项 |
| `world-relief-map` | [`WorldReliefMap`](world-relief-map/README.md) | 世界立体地形模型 | `highlight, labels` | 0 项 |
| `soil-sampling-kit` | [`SoilSamplingKit`](soil-sampling-kit/README.md) | 土壤采样观察工具 | `layout` | 0 项 |
| `handheld-gps` | [`HandheldGps`](handheld-gps/README.md) | 手持GPS接收机 | `satellites` | 0 项 |
| `gis-teaching-system` | [`GisTeachingSystem`](gis-teaching-system/README.md) | GIS教学系统 | `layer` | 0 项 |

### 实验台、标注与通用原语（23 个）

| 目录 id | 导出组件 | 中文名称 | 核心属性 | 复用/关联 |
|---|---|---|---|---|
| `lab-bench` | [`LabBench`](lab-bench/README.md) | 标准实验台 | `width, depth` | 104 项 |
| `physics-lab-bench` | [`PhysicsLabBench`](physics-lab-bench/README.md) | 物理实验台容器 | `width, depth` | 10 项 |
| `chem-lab-bench` | [`ChemLabBench`](chem-lab-bench/README.md) | 化学长实验台 | `width, depth` | 25 项 |
| `bio-specimen-bench` | [`BioSpecimenBench`](bio-specimen-bench/README.md) | 生物解剖/标本台 | `width, depth` | 15 项 |
| `bench-pad` | [`BenchPad`](bench-pad/README.md) | 实验防滑/绝缘衬垫 | `size, dark` | 4 项 |
| `porcelain-base` | [`PorcelainBase`](porcelain-base/README.md) | 陶瓷槽座/耐高温底托 | `size, color` | 5 项 |
| `bottle-label` | [`BottleLabel`](bottle-label/README.md) | 试剂标签牌 | `text, width` | 26 项 |
| `circuit-label-plate` | [`CircuitLabelPlate`](circuit-label-plate/README.md) | 电路器件铭牌标签 | `text, width, height, color` | 3 项 |
| `instrument-sign-plate` | [`InstrumentSignPlate`](instrument-sign-plate/README.md) | 多行精密仪表铭牌 | `size, lines, rotation` | 9 项 |
| `specimen-name-plate` | [`SpecimenNamePlate`](specimen-name-plate/README.md) | 标本说明标牌 | `text, width, height, color` | 5 项 |
| `label-badge` | [`LabelBadge`](label-badge/README.md) | 3D 空间浮动标注牌 | `children, tone` | 139 项 |
| `action-button` | [`ActionButton`](action-button/README.md) | 3D 场景内交互按钮 | `label` | 102 项 |
| `draggable-handle` | [`DraggableHandle`](draggable-handle/README.md) | 3D 轴向可拖拽交互手柄 | `label, value, min, max, step, axis` | 10 项 |
| `overlay-plot` | [`OverlayPlot`](overlay-plot/README.md) | HUD 实时二维数据曲线窗 | `title, axes, range, traces` | 10 项 |
| `arrow-vector` | [`ArrowVector`](arrow-vector/README.md) | 3D 空间矢量箭头 | `from, to, color` | 9 项 |
| `line-arrow-2d` | [`LineArrow2D`](line-arrow-2d/README.md) | 细线几何/光线指示箭头 | `from, to, color` | 41 项 |
| `metal-block` | [`MetalBlock`](metal-block/README.md) | 倒角金属块原语 | `size, color` | 106 项 |
| `box-block` | [`BoxBlock`](box-block/README.md) | 方柱 / 木块原语 | `size, color` | 27 项 |
| `machined-block` | [`MachinedBlock`](machined-block/README.md) | 精密机械加工金属块 | `size, color, metal, rough` | 10 项 |
| `cylinder-rod` | [`CylinderRod`](cylinder-rod/README.md) | 两点间金属连接杆 | `from, to, radius, color` | 110 项 |
| `metal-cylinder` | [`MetalCylinder`](metal-cylinder/README.md) | 精密金属圆柱轴 | `radius, length, color` | 9 项 |
| `metal-sphere` | [`MetalSphere`](metal-sphere/README.md) | 实验金属小球 | `color, r, metalness` | 2 项 |
| `polyline-3d` | [`Polyline3D`](polyline-3d/README.md) | 3D 空间折线 / 悬绳 | `points, color, lineWidth` | 81 项 |

## 与上下层的关系

- 上层入口：[组件库总览](../README.md)；底层渲染器与原语实现来自 [`_shared/runtime.js`](../_shared/runtime.js)。

## 已知的坑与纪律

- 独立调用 `mount(container, options)` 时默认附带实验桌面；如需纯悬空单仪器预览，传 `{ showBench: false }`。
- 含动态火焰/粒子的仪器（如 `alcohol-lamp`、`flame`、`particle-cloud`、`gas-diffusion-cloud`）在 `mount()` 时自动驱动实时动画时钟。
