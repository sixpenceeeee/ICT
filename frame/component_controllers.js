/* COMPONENT_CONTROLLERS — reusable parameter controllers for the 343 Three.js apparatus library. */
(function (global) {
  'use strict';

  var registry = Object.create(null);
  var clamp = function (v, lo, hi) { return Math.max(lo, Math.min(hi, v)); };
  var num = function (v, fallback) {
    var n = Number(v);
    return isFinite(n) ? n : fallback;
  };
  var round = function (v, step) { return Math.round(v / step) * step; };
  var props = function (id, value) { var out = {}; out[id] = value || {}; return out; };

  function register(def) {
    def.defaults = def.defaults || {};
    def.fields = def.fields || [];
    def.components = def.components || [];
    registry[def.id] = def;
    return def;
  }

  function create(id, view, options) {
    var def = registry[id] || registry[String(id || '').toLowerCase()];
    if (!def) throw new Error('未注册的组件控制器：' + id);
    options = options || {};
    var state = Object.assign({}, def.defaults, options.initial || {});
    var running = false;
    function apply(input) {
      input = Object.assign({}, state, input || {});
      var normalized = def.normalize ? def.normalize(input) : input;
      var result = def.compute ? def.compute(normalized, state, options) : {};
      state = Object.assign({}, normalized, result.state || {}, { result: result.result || {} });
      var payload = Object.assign({}, normalized, result.result || {});
      if (result.componentProps) payload.componentProps = result.componentProps;
      if (result.assembly) payload.assembly = result.assembly;
      if (result.custom) payload.custom = result.custom;
      if (result.time !== undefined) payload.time = result.time;
      payload.running = running;
      if (view && typeof view.setProps === 'function') view.setProps(payload);
      if (typeof options.onUpdate === 'function') options.onUpdate(state, result);
      return state;
    }
    var controller = {
      id: def.id,
      subject: def.subject,
      metadata: def,
      getState: function () { return JSON.parse(JSON.stringify(state)); },
      setParameters: apply,
      setProps: apply,
      setRunning: function (value) { running = Boolean(value); return apply({}); },
      reset: function () { state = Object.assign({}, def.defaults); return apply({}); },
      dispose: function () { view = null; }
    };
    controller.setParameters(options.initial || {});
    return controller;
  }

  function massKg(v, fallback) { return Math.max(0, num(v, fallback || 0) / 1000); }

  /* ------------------------------ physics ------------------------------ */
  register({
    id: 'physics-action-reaction', subject: '物理', title: '力的相互作用',
    components: ['lab-bench', 'metal-block', 'dynamometer-hook', 'line-arrow-2d'],
    defaults: { tension: 2, running: false, focusedMeter: null },
    fields: ['tension'],
    normalize: function (p) {
      return { tension: clamp(num(p.tension, 2), 0, 5), running: Boolean(p.running), focusedMeter: p.focusedMeter };
    },
    compute: function (p) {
      var force = p.running ? p.tension : 0;
      var length = 0.124 * force;
      var onA = p.focusedMeter === 'meterA', onB = p.focusedMeter === 'meterB';
      return {
        result: {
          title: '两只测力计的示数',
          value: 'A = B = ' + force.toFixed(1) + ' N',
          readings: [force, force, -force],
          details: [
            'B 对 A：' + (force ? '+' : '') + force.toFixed(1) + ' N' + (force ? '（向右）' : ''),
            'A 对 B：' + (force ? '−' : '') + force.toFixed(1) + ' N' + (force ? '（向左）' : '')
          ].concat(onA ? ['此力作用在 A 上，由 B 施加。'] : onB ? ['此力作用在 B 上，由 A 施加。'] : [])
        },
        componentProps: {
          meterA: { value: force },
          meterB: { value: force },
          forceOnA: { visible: force > 0, from: [-length / 2, 0, 0], to: [length / 2, 0, 0], color: onA ? '#ffffff' : '#65cffa', scale: Math.min(1, force / 1.5) },
          forceOnB: { visible: force > 0, from: [length / 2, 0, 0], to: [-length / 2, 0, 0], color: onB ? '#ffffff' : '#ffcc7a', scale: Math.min(1, force / 1.5) }
        }
      };
    }
  });
  register({
    id: 'physics-spring-elasticity', subject: '物理', title: '弹簧控制器',
    components: ['retort-stand', 'iron-clamp', 'spring-body', 'hooked-weights', 'scale-ruler', 'pointer'],
    defaults: { mass_g: 200, stiffness: 20, naturalLength_cm: 20 },
    fields: ['mass_g', 'stiffness', 'naturalLength_cm'],
    normalize: function (p) { return { mass_g: clamp(round(num(p.mass_g, 200), 50), 0, 1000), stiffness: clamp(num(p.stiffness, 20), 1, 100), naturalLength_cm: clamp(num(p.naturalLength_cm, 20), 5, 50) }; },
    compute: function (p) {
      var force = massKg(p.mass_g) * 9.8, extension = force / p.stiffness, extensionCm = extension * 100;
      return {
        result: { force_N: force, extension_cm: extensionCm, totalLength_cm: p.naturalLength_cm + extensionCm },
        componentProps: {
          'spring-body': { stretch: clamp(.35 + extension * 2.55, .18, 1.2) },
          'hooked-weights': { count: clamp(Math.round(p.mass_g / 50), 0, 12) },
          'pointer': { at: [0.23, 1.35 - extension * 2.55, 0] }
        }
      };
    }
  });
  register({
    id: 'physics-buoyancy', subject: '物理', title: '浮力控制器',
    components: ['retort-stand', 'spring-dynamometer', 'suspension-line', 'metal-block', 'overflow-cup', 'graduated-cylinder'],
    defaults: { mass_g: 300, volume_cm3: 120, immersion: .65, density_kg_m3: 1000 },
    fields: ['mass_g', 'volume_cm3', 'immersion', 'density_kg_m3'],
    normalize: function (p) {
      return {
        mass_g: clamp(num(p.mass_g, 300), 50, 800),
        volume_cm3: clamp(num(p.volume_cm3, 120), 20, 300),
        immersion: clamp(num(p.immersion, .65), 0, 1),
        density_kg_m3: clamp(num(p.density_kg_m3, 1000), 500, 1500)
      };
    },
    compute: function (p) {
      var weight = massKg(p.mass_g) * 9.8;
      var displacedVolume = p.volume_cm3 * p.immersion;
      var buoyancy = p.density_kg_m3 * displacedVolume / 1000000 * 9.8;
      var reading = Math.max(0, weight - buoyancy);
      return {
        result: {
          weight_N: weight,
          buoyancy_N: buoyancy,
          displacedVolume_cm3: displacedVolume,
          reading_N: reading
        },
        componentProps: {
          'spring-dynamometer': { value: reading, max: 10 },
          'metal-block': { at: [-.25, .85 - p.immersion * .25, 0] },
          'overflow-cup': { level: 1.4 },
          'graduated-cylinder': { capacity: Math.max(50, Math.min(300, displacedVolume + 50)) }
        }
      };
    }
  });
  register({
    id: 'physics-hooked-weights', subject: '物理', title: '钩码控制器',
    components: ['hooked-weights'], defaults: { count: 3, unitMass_g: 50 }, fields: ['count', 'unitMass_g'],
    normalize: function (p) { return { count: clamp(Math.round(num(p.count, 3)), 0, 12), unitMass_g: clamp(num(p.unitMass_g, 50), 10, 200) }; },
    compute: function (p) { var total = p.count * p.unitMass_g; return { result: { totalMass_g: total, force_N: total / 1000 * 9.8 }, componentProps: props('hooked-weights', { count: p.count }) }; }
  });
  register({
    id: 'physics-iron-stand-assembly', subject: '物理', title: '铁架台组装控制器',
    components: ['retort-stand', 'spring-oscillator', 'dynamometer-hook', 'scale-ruler'],
    defaults: { standHeight: 2.6, springY: 1.65, rulerOffset: .32 }, fields: ['standHeight', 'springY', 'rulerOffset'],
    normalize: function (p) { return { standHeight: clamp(num(p.standHeight, 2.6), 1.5, 4), springY: clamp(num(p.springY, 1.65), .5, 3.5), rulerOffset: clamp(num(p.rulerOffset, .32), .05, .8) }; },
    compute: function (p) { return { result: { anchors: { stand: [0, 0, 0], spring: [.55, p.springY, 0], ruler: [.9, p.springY, .12] }, assemblyReady: true } }; }
  });
  register({
    id: 'physics-pulley', subject: '物理', title: '滑轮组控制器',
    components: ['pulley', 'pulley-sheave-pair', 'hooked-weights'], defaults: { load_g: 200, pulleyCount: 1, ropeLength: 2, height: 1 }, fields: ['load_g', 'pulleyCount', 'ropeLength', 'height'],
    normalize: function (p) { return { load_g: clamp(num(p.load_g, 200), 0, 1000), pulleyCount: clamp(Math.round(num(p.pulleyCount, 1)), 1, 4), ropeLength: clamp(num(p.ropeLength, 2), .5, 6), height: clamp(num(p.height, 1), .1, 3) }; },
    compute: function (p) { return { result: { loadForce_N: massKg(p.load_g) * 9.8, mechanicalAdvantage: p.pulleyCount * 2, ropeTravel: p.height * p.pulleyCount * 2 }, componentProps: props('hooked-weights', { count: Math.max(1, Math.round(p.load_g / 50)) }) }; }
  });
  register({
    id: 'physics-galileo-incline', subject: '物理', title: '伽利略理想斜面控制器',
    components: ['lab-bench', 'metal-block', 'galileo-ramp', 'metal-sphere', 'scale-ruler'],
    defaults: { height: 12, angle: 20, mass: 50 }, fields: ['height', 'angle', 'mass'],
    normalize: function (p) {
      return {
        height: clamp(num(p.height, 12), 8, 16),
        angle: clamp(round(num(p.angle, 20), 10), 0, 30),
        mass: clamp(round(num(p.mass, 50), 10), 30, 100),
        demoTime: Math.max(0, num(p.demoTime, 0))
      };
    },
    compute: function (p, previous, options) {
      var layout = options.layout;
      var ramp = layout.assembly.find(function (item) { return item.instanceId === 'ramp'; });
      var sphere = layout.assembly.find(function (item) { return item.instanceId === 'sphere'; });
      var origin = layout.anchors[ramp.anchor];
      var scale = ramp.props.scale;
      var radius = sphere.props.r;
      var leftAngle = 20 * Math.PI / 180;
      var rightAngle = p.angle * Math.PI / 180;
      var leftSlope = Math.tan(leftAngle), rightSlope = Math.tan(rightAngle);
      var surfaceBottom = origin[1] + scale * 0.1;
      // Intersect the two lines offset by one ball radius. At the joint
      // the ball touches both sides, so switching slopes cannot jump or clip.
      var jointX = radius * (1 / Math.cos(leftAngle) - 1 / Math.cos(rightAngle)) / (leftSlope + rightSlope);
      var jointY = surfaceBottom - jointX * leftSlope + radius / Math.cos(leftAngle);
      var unitsPerMeter = (jointX - (layout.anchors[sphere.anchor][0] - origin[0])) * leftSlope / 0.12;
      var rise = p.height / 100 * unitsPerMeter;
      var gravity = 9.81 * 5 / 7 * unitsPerMeter;
      var down = gravity * Math.sin(leftAngle), up = gravity * Math.sin(rightAngle);
      var bottomSpeed = Math.sqrt(2 * gravity * rise);
      var bottomTime = bottomSpeed / down;
      var horizontalTravel = scale * 1.0 - jointX;
      var duration = bottomTime + (up ? bottomSpeed / up : horizontalTravel / bottomSpeed);
      var time = Math.min(p.demoTime, duration);
      var afterBottom = Math.max(0, time - bottomTime);
      var x = time <= bottomTime
        ? jointX + (0.5 * down * time * time - rise / Math.sin(leftAngle)) * Math.cos(leftAngle)
        : jointX + (bottomSpeed * afterBottom - 0.5 * up * afterBottom ** 2) * Math.cos(rightAngle);
      var y = jointY + (time <= bottomTime ? (jointX - x) * leftSlope : (x - jointX) * rightSlope);
      var endX = rightSlope ? Math.max(1.2, (jointX + 0.16 * unitsPerMeter / rightSlope + radius) / scale) : 1.2;
      var points = [
        { surfaceX: -1.2, surfaceY: 0.1 + 1.2 * leftSlope, angle: -leftAngle },
        { surfaceX: 0, surfaceY: 0.1, angle: 0 },
        { surfaceX: endX, surfaceY: 0.1 + endX * rightSlope, angle: rightAngle }
      ];
      // The sphere's component origin is one radius below its center.
      var at = [origin[0] + x, y - radius, origin[2]];
      var ended = p.demoTime >= duration;
      var stage = time === 0 ? '等待释放' : time < bottomTime ? '沿左坡下行' :
        up ? (ended ? '到达首次回升最高点' : '沿右坡回升') :
          (ended ? '观察结束，球在理想水平面上仍会继续' : '沿水平轨道匀速前进');
      return {
        result: {
          releaseHeight_cm: p.height, rightAngle_deg: p.angle, mass_g: p.mass,
          idealReturnHeight_cm: p.angle === 0 ? null : p.height,
          ended: ended,
          stage: stage,
          title: '球心相对最低点的高度',
          value: ((y - jointY) / unitsPerMeter * 100).toFixed(1) + ' cm',
          details: [stage, '速度 ' + ((time <= bottomTime ? down * time : Math.max(0, bottomSpeed - up * afterBottom)) / unitsPerMeter).toFixed(2) + ' m/s']
        },
        componentProps: { ramp: { points: points }, sphere: { at: at } }
      };
    }
  });
  register({
    id: 'physics-inclined-cart', subject: '物理', title: '斜面小车控制器',
    components: ['tilted-ramp', 'dynamics-cart', 'metric-rail-scale'], defaults: { angle_deg: 20, cartMass_g: 200, releaseHeight_cm: 12, friction: .08, time: 0 }, fields: ['angle_deg', 'cartMass_g', 'releaseHeight_cm', 'friction', 'time'],
    normalize: function (p) { return { angle_deg: clamp(num(p.angle_deg, 20), 5, 45), cartMass_g: clamp(num(p.cartMass_g, 200), 50, 1000), releaseHeight_cm: clamp(num(p.releaseHeight_cm, 12), 0, 100), friction: clamp(num(p.friction, .08), 0, 1), time: Math.max(0, num(p.time, 0)) }; },
    compute: function (p) { var a = p.angle_deg * Math.PI / 180, acc = 9.8 * (Math.sin(a) - p.friction * Math.cos(a)); return { result: { acceleration_mps2: Math.max(0, acc), displacement_cm: Math.max(0, .5 * acc * p.time * p.time * 100) }, componentProps: { 'tilted-ramp': { angle: a }, 'dynamics-cart': { angle: a, travel: Math.max(0, .5 * acc * p.time * p.time) } }, time: p.time }; }
  });
  register({
    id: 'physics-friction', subject: '物理', title: '摩擦力控制器', components: ['dynamics-cart', 'force-sensor', 'stacked-weight'],
    defaults: { mass_g: 500, friction: .3, pull_N: 1.47, moving: true }, fields: ['mass_g', 'friction', 'pull_N', 'moving'],
    normalize: function (p) { return { mass_g: clamp(num(p.mass_g, 500), 50, 2000), friction: clamp(num(p.friction, .3), 0, 1), pull_N: Math.max(0, num(p.pull_N, 1.47)), moving: Boolean(p.moving) }; },
    compute: function (p) { return { result: { normal_N: massKg(p.mass_g) * 9.8, friction_N: p.friction * massKg(p.mass_g) * 9.8, balanced: Math.abs(p.pull_N - p.friction * massKg(p.mass_g) * 9.8) < .08 }, componentProps: { 'dynamics-cart': { weights: Math.max(1, Math.round(p.mass_g / 100)) } } }; }
  });
  register({
    id: 'physics-pendulum', subject: '物理', title: '单摆控制器', components: ['pendulum-bob-assembly', 'stopwatch'],
    defaults: { length_cm: 80, bobMass_g: 50, angle_deg: 10, time: 0 }, fields: ['length_cm', 'bobMass_g', 'angle_deg', 'time'],
    normalize: function (p) { return { length_cm: clamp(num(p.length_cm, 80), 10, 200), bobMass_g: clamp(num(p.bobMass_g, 50), 10, 500), angle_deg: clamp(num(p.angle_deg, 10), 0, 45), time: Math.max(0, num(p.time, 0)) }; },
    compute: function (p) { var period = 2 * Math.PI * Math.sqrt(p.length_cm / 100 / 9.8); return { result: { period_s: period, cycles: Math.floor(p.time / period) }, componentProps: { 'pendulum-bob-assembly': { length: p.length_cm / 100, angle: p.angle_deg * Math.PI / 180 }, stopwatch: { seconds: p.time } }, time: p.time }; }
  });
  register({
    id: 'physics-optical-bench', subject: '物理', title: '光具座控制器', components: ['optical-bench', 'optical-candle', 'convex-lens', 'optical-screen'],
    defaults: { focalLength_cm: 10, objectDistance_cm: 30, screenDistance_cm: 15 }, fields: ['focalLength_cm', 'objectDistance_cm', 'screenDistance_cm'],
    normalize: function (p) { return { focalLength_cm: clamp(num(p.focalLength_cm, 10), 2, 50), objectDistance_cm: clamp(num(p.objectDistance_cm, 30), 3, 100), screenDistance_cm: clamp(num(p.screenDistance_cm, 3), 0, 150) }; },
    compute: function (p) { var denom = 1 / p.focalLength_cm - 1 / p.objectDistance_cm, image = denom > 0 ? 1 / denom : Infinity; return { result: { imageDistance_cm: image, imageType: image > 0 ? '实像' : '虚像' }, assembly: [{ component: 'optical-candle', at: [-p.objectDistance_cm / 100, .8, 0] }, { component: 'convex-lens', at: [0, .8, 0] }, { component: 'optical-screen', at: [Math.min(1.5, image / 100), .8, 0] }] }; }
  });
  register({
    id: 'physics-circuit', subject: '物理', title: '电路控制器', components: ['dc-source-box', 'fixed-resistor', 'ammeter', 'voltmeter', 'compact-switch'],
    defaults: { voltage_V: 6, resistance_ohm: 10, switchOn: true }, fields: ['voltage_V', 'resistance_ohm', 'switchOn'],
    normalize: function (p) { return { voltage_V: clamp(num(p.voltage_V, 6), 0, 24), resistance_ohm: Math.max(.1, num(p.resistance_ohm, 10)), switchOn: Boolean(p.switchOn) }; },
    compute: function (p) { var current = p.switchOn ? p.voltage_V / p.resistance_ohm : 0; return { result: { current_A: current, power_W: current * p.voltage_V }, componentProps: { 'dc-source-box': { voltage: p.voltage_V }, 'fixed-resistor': { resistance: p.resistance_ohm }, 'compact-switch': { on: p.switchOn }, ammeter: { value: current }, voltmeter: { value: p.voltage_V } } }; }
  });
  register({
    id: 'physics-electromagnet', subject: '物理', title: '电磁控制器', components: ['electromagnet', 'dc-source-box', 'bar-magnet'], defaults: { current_A: 1, turns: 200, gap_cm: 2 }, fields: ['current_A', 'turns', 'gap_cm'],
    normalize: function (p) { return { current_A: clamp(num(p.current_A, 1), 0, 5), turns: clamp(Math.round(num(p.turns, 200)), 20, 1000), gap_cm: clamp(num(p.gap_cm, 2), .1, 20) }; },
    compute: function (p) { return { result: { magneticIndex: p.current_A * p.turns / Math.max(.1, p.gap_cm) }, componentProps: { electromagnet: { current: p.current_A, turns: p.turns } } }; }
  });
  register({
    id: 'physics-thermal-heating', subject: '物理', title: '温度与加热控制器', components: ['calorimeter', 'electric-heater', 'thermometer'], defaults: { power_W: 400, mass_g: 200, initialTemp_C: 20, time_s: 0, specificHeat: 4200 }, fields: ['power_W', 'mass_g', 'initialTemp_C', 'time_s', 'specificHeat'],
    normalize: function (p) { return { power_W: clamp(num(p.power_W, 400), 0, 2000), mass_g: clamp(num(p.mass_g, 200), 10, 2000), initialTemp_C: clamp(num(p.initialTemp_C, 20), -20, 100), time_s: Math.max(0, num(p.time_s, 0)), specificHeat: Math.max(1, num(p.specificHeat, 4200)) }; },
    compute: function (p) { var delta = p.power_W * p.time_s / (massKg(p.mass_g) * p.specificHeat); return { result: { temperature_C: p.initialTemp_C + delta, heat_J: p.power_W * p.time_s }, componentProps: { 'electric-heater': { power: p.power_W }, thermometer: { temperature: p.initialTemp_C + delta } }, time: p.time_s }; }
  });
  register({
    id: 'physics-measuring-instrument', subject: '物理', title: '测量仪器控制器', components: ['scale-ruler', 'force-sensor', 'spring-dynamometer'], defaults: { value: 1.5, max: 10, unit: 'N' }, fields: ['value', 'max', 'unit'],
    normalize: function (p) { return { value: clamp(num(p.value, 1.5), 0, num(p.max, 10)), max: Math.max(.1, num(p.max, 10)), unit: String(p.unit || 'N') }; },
    compute: function (p) { return { result: { reading: p.value, ratio: p.value / p.max }, componentProps: { 'force-sensor': { value: p.value, max: p.max }, 'spring-dynamometer': { value: p.value, max: p.max } } }; }
  });

  /* ------------------------------ chemistry ------------------------------ */
  register({
    id: 'chemistry-acid-base-titration', subject: '化学', title: '酸碱滴定控制器', components: ['chem-stand', 'burette', 'conical-flask', 'dropper-pipette'], defaults: { burette_mL: 0, concentration_molL: .1, sample_mL: 25, sampleConcentration_molL: .1, indicator: '酚酞' }, fields: ['burette_mL', 'concentration_molL', 'sample_mL', 'sampleConcentration_molL', 'indicator'],
    normalize: function (p) { return { burette_mL: clamp(num(p.burette_mL, 0), 0, 50), concentration_molL: Math.max(0, num(p.concentration_molL, .1)), sample_mL: Math.max(0, num(p.sample_mL, 25)), sampleConcentration_molL: Math.max(0, num(p.sampleConcentration_molL, .1)), indicator: String(p.indicator || '酚酞') }; },
    compute: function (p) { var equivalence = p.sample_mL * p.sampleConcentration_molL / Math.max(.0001, p.concentration_molL); return { result: { equivalence_mL: equivalence, pH: p.burette_mL < equivalence ? 2 + 12 * p.burette_mL / Math.max(1, equivalence) : 7 + 7 * Math.min(1, (p.burette_mL - equivalence) / Math.max(1, equivalence)) }, componentProps: { burette: { reading: p.burette_mL, includeClamp: false }, 'conical-flask': { liquid: p.sample_mL / 100 }, 'dropper-pipette': { active: p.burette_mL > 0 } } }; }
  });
  register({
    id: 'chemistry-water-electrolysis', subject: '化学', title: '电解水控制器', components: ['electrolysis-cell', 'dc-source-box', 'gas-jar', 'glass-tube'], defaults: { voltage_V: 6, time_s: 0, running: false }, fields: ['voltage_V', 'time_s', 'running'],
    normalize: function (p) {
      var voltage = p.voltage != null ? p.voltage : (p.voltage_V != null ? p.voltage_V : 6);
      var time = p.time != null ? p.time : (p.time_s != null ? p.time_s : 0);
      var running = p.connected != null ? p.connected : p.running;
      return { voltage_V: clamp(num(voltage, 6), 0, 12), time_s: Math.max(0, num(time, 0)), running: Boolean(running) };
    },
    compute: function (p) {
      var rate = p.voltage_V < 4 ? 0 : (p.voltage_V - 3) * .4;
      // time_s is the accumulated experiment time.  Pausing stops the
      // animation, but must not erase the gas already collected.
      var hydrogen = rate * p.time_s;
      var oxygen = hydrogen / 2;
      var capacity = 200;
      var hydrogenRatio = clamp(hydrogen / capacity, 0, .9);
      var oxygenRatio = clamp(oxygen / capacity, 0, .9);
      return {
        result: { hydrogen_mL: hydrogen, oxygen_mL: oxygen, ratio: 2, warning: p.voltage_V < 4 ? '电压过低' : '' },
        componentProps: {
          'electrolysis-cell': { voltage: p.voltage_V, powered: p.running && p.voltage_V >= 4, running: p.running, time: p.time_s },
          leftCylinder: { fill: Math.max(.08, 1 - hydrogenRatio), gasVolume: hydrogen, capacity: capacity, gasLabel: 'H₂' },
          rightCylinder: { fill: Math.max(.08, 1 - oxygenRatio), gasVolume: oxygen, capacity: capacity, gasLabel: 'O₂' },
          'graduated-cylinder': { fill: Math.max(.08, 1 - hydrogenRatio), gasVolume: hydrogen, capacity: capacity },
          liquid: { fill: .45, level: .45 },
          'liquid-fill': { fill: .45, level: .45 },
          particles: { active: p.running && p.voltage_V >= 4, count: p.running ? Math.round(4 + p.voltage_V * 2) : 0, time: p.time_s, density: clamp((p.voltage_V - 3) / 6, 0, 1) },
          'particle-cloud': { active: p.running && p.voltage_V >= 4, count: p.running ? Math.round(4 + p.voltage_V * 2) : 0, time: p.time_s },
          label: { children: '负极 H₂：' + hydrogen.toFixed(1) + ' mL\n正极 O₂：' + oxygen.toFixed(1) + ' mL\n体积比≈2:1' },
          'label-badge': { children: 'H₂ : O₂ ≈ 2 : 1' }
        },
        time: p.time_s
      };
    }
  });
  register({
    id: 'chemistry-gas-generation', subject: '化学', title: '气体制取控制器', components: ['reaction-beaker', 'glass-tube', 'gas-jar', 'chem-stand'], defaults: { reactant_g: 10, rate: 1, time_s: 0, running: false }, fields: ['reactant_g', 'rate', 'time_s', 'running'],
    normalize: function (p) { return { reactant_g: clamp(num(p.reactant_g, 10), 0, 100), rate: clamp(num(p.rate, 1), 0, 5), time_s: Math.max(0, num(p.time_s, 0)), running: Boolean(p.running) }; },
    compute: function (p) { var gas = p.running ? Math.min(p.reactant_g * 24, p.rate * p.time_s) : 0; return { result: { gas_mL: gas, remaining_g: Math.max(0, p.reactant_g - gas / 24) }, componentProps: { 'reaction-beaker': { bubbling: p.running, rate: p.rate }, 'gas-jar': { volume: gas / 1000 } }, time: p.time_s }; }
  });
  register({
    id: 'chemistry-gas-collection', subject: '化学', title: '气体收集控制器', components: ['gas-jar', 'glass-tube', 'water-bath'], defaults: { gas_mL: 0, capacity_mL: 500, waterLevel: .8, collecting: false }, fields: ['gas_mL', 'capacity_mL', 'waterLevel', 'collecting'],
    normalize: function (p) { return { gas_mL: clamp(num(p.gas_mL, 0), 0, num(p.capacity_mL, 500)), capacity_mL: Math.max(1, num(p.capacity_mL, 500)), waterLevel: clamp(num(p.waterLevel, .8), 0, 1), collecting: Boolean(p.collecting) }; },
    compute: function (p) { return { result: { fillRatio: p.gas_mL / p.capacity_mL, waterDisplaced: p.gas_mL / p.capacity_mL }, componentProps: { 'gas-jar': { volume: p.gas_mL / p.capacity_mL, capacity: p.capacity_mL }, 'water-bath': { level: Math.max(0, p.waterLevel - p.gas_mL / p.capacity_mL) } } }; }
  });
  register({
    id: 'chemistry-boiling', subject: '化学', title: '水沸腾控制器', components: ['reaction-beaker', 'electric-heater', 'thermometer'], defaults: { power_W: 400, pressure_kPa: 101.3, time_s: 0, running: false, waterMass_g: 200 }, fields: ['power_W', 'pressure_kPa', 'time_s', 'running', 'waterMass_g'],
    normalize: function (p) { return { power_W: clamp(num(p.power_W, 400), 0, 2000), pressure_kPa: clamp(num(p.pressure_kPa, 101.3), 50, 120), time_s: Math.max(0, num(p.time_s, 0)), running: Boolean(p.running), waterMass_g: clamp(num(p.waterMass_g, 200), 10, 1000) }; },
    compute: function (p) { var boilTemp = 100 - (p.pressure_kPa - 101.3) * .27, temp = Math.min(boilTemp, 20 + p.power_W * p.time_s / (p.waterMass_g * 4.2 * 10)); var boiling = p.running && temp >= boilTemp - .5; return { result: { temperature_C: temp, boiling: boiling, bubbleRate: boiling ? clamp(p.power_W / 400, .3, 3) : 0, steamRate: boiling ? clamp(p.power_W / 500, .1, 2) : 0 }, componentProps: { 'electric-heater': { power: p.power_W }, thermometer: { temperature: temp }, bubbles: { active: boiling, count: boiling ? Math.round(8 + p.power_W / 40) : 0 } }, time: p.time_s }; }
  });
  register({
    id: 'chemistry-solution-mixing', subject: '化学', title: '溶液混合控制器', components: ['reaction-beaker', 'liquid-fill', 'glass-rod'], defaults: { volumeA_mL: 50, concentrationA: .1, volumeB_mL: 50, concentrationB: .1, mixing: false }, fields: ['volumeA_mL', 'concentrationA', 'volumeB_mL', 'concentrationB', 'mixing'],
    normalize: function (p) { return { volumeA_mL: Math.max(0, num(p.volumeA_mL, 50)), concentrationA: Math.max(0, num(p.concentrationA, .1)), volumeB_mL: Math.max(0, num(p.volumeB_mL, 50)), concentrationB: Math.max(0, num(p.concentrationB, .1)), mixing: Boolean(p.mixing) }; },
    compute: function (p) { var total = p.volumeA_mL + p.volumeB_mL, amount = p.volumeA_mL * p.concentrationA + p.volumeB_mL * p.concentrationB; return { result: { totalVolume_mL: total, concentration: total ? amount / total : 0 }, componentProps: { 'liquid-fill': { volume: total / 200, mixing: p.mixing }, 'reaction-beaker': { liquidLevel: total / 200 } } }; }
  });
  register({
    id: 'chemistry-precipitation', subject: '化学', title: '沉淀反应控制器', components: ['reaction-beaker', 'liquid-fill', 'solid-heap'], defaults: { volume_mL: 100, reagent_mol: .1, limiting_mol: .08, mixing: false }, fields: ['volume_mL', 'reagent_mol', 'limiting_mol', 'mixing'],
    normalize: function (p) { return { volume_mL: Math.max(0, num(p.volume_mL, 100)), reagent_mol: Math.max(0, num(p.reagent_mol, .1)), limiting_mol: Math.max(0, num(p.limiting_mol, .08)), mixing: Boolean(p.mixing) }; },
    compute: function (p) { var precip = Math.min(p.reagent_mol, p.limiting_mol); return { result: { precipitate_mol: precip, excess_mol: Math.abs(p.reagent_mol - p.limiting_mol) }, componentProps: { 'solid-heap': { amount: precip, visible: precip > 0 }, 'liquid-fill': { volume: p.volume_mL / 200, mixing: p.mixing } } }; }
  });
  register({
    id: 'chemistry-filtration', subject: '化学', title: '过滤控制器', components: ['funnel', 'filter-paper', 'glass-vessel'], defaults: { mixture_mL: 100, flowRate_mLmin: 10, time_s: 0 }, fields: ['mixture_mL', 'flowRate_mLmin', 'time_s'],
    normalize: function (p) { return { mixture_mL: Math.max(0, num(p.mixture_mL, 100)), flowRate_mLmin: Math.max(0, num(p.flowRate_mLmin, 10)), time_s: Math.max(0, num(p.time_s, 0)) }; },
    compute: function (p) { var filtered = Math.min(p.mixture_mL, p.flowRate_mLmin * p.time_s / 60); return { result: { filtered_mL: filtered, remaining_mL: p.mixture_mL - filtered }, componentProps: { funnel: { flow: p.flowRate_mLmin > 0 }, 'glass-vessel': { liquid: filtered / 200 } }, time: p.time_s }; }
  });
  register({
    id: 'chemistry-distillation', subject: '化学', title: '蒸馏控制器', components: ['distillation-flask', 'liebig-condenser', 'glass-vessel', 'electric-heater'], defaults: { power_W: 500, time_s: 0, boilingPoint_C: 78, liquid_mL: 100 }, fields: ['power_W', 'time_s', 'boilingPoint_C', 'liquid_mL'],
    normalize: function (p) { return { power_W: clamp(num(p.power_W, 500), 0, 2000), time_s: Math.max(0, num(p.time_s, 0)), boilingPoint_C: clamp(num(p.boilingPoint_C, 78), 0, 150), liquid_mL: Math.max(0, num(p.liquid_mL, 100)) }; },
    compute: function (p) { var temp = Math.min(p.boilingPoint_C, 20 + p.power_W * p.time_s / 1000); var distillate = temp >= p.boilingPoint_C ? Math.min(p.liquid_mL, (p.time_s - 100) * p.power_W / 5000) : 0; return { result: { temperature_C: temp, distillate_mL: Math.max(0, distillate) }, componentProps: { 'electric-heater': { power: p.power_W }, 'distillation-flask': { temperature: temp }, 'glass-vessel': { liquid: Math.max(0, distillate) / 200 } }, time: p.time_s }; }
  });
  register({
    id: 'chemistry-ph-indicator', subject: '化学', title: 'pH 指示控制器', components: ['reaction-beaker', 'liquid-fill', 'test-tube'], defaults: { pH: 7, indicator: '紫色石蕊' }, fields: ['pH', 'indicator'],
    normalize: function (p) { return { pH: clamp(num(p.pH, 7), 0, 14), indicator: String(p.indicator || '紫色石蕊') }; },
    compute: function (p) { var color = p.pH < 5 ? '#ef6c75' : p.pH > 9 ? '#6389e8' : '#b78bd0'; return { result: { acidity: p.pH < 7 ? '酸性' : p.pH > 7 ? '碱性' : '中性', indicatorColor: color }, componentProps: { 'liquid-fill': { color: color, volume: .45 }, 'reaction-beaker': { color: color } } }; }
  });
  register({
    id: 'chemistry-combustion', subject: '化学', title: '燃烧控制器', components: ['alcohol-lamp', 'flame', 'gas-jar'], defaults: { fuel: 50, oxygenRatio: 21, running: false, time_s: 0 }, fields: ['fuel', 'oxygenRatio', 'running', 'time_s'],
    normalize: function (p) { return { fuel: clamp(num(p.fuel, 50), 0, 100), oxygenRatio: clamp(num(p.oxygenRatio, 21), 0, 100), running: Boolean(p.running), time_s: Math.max(0, num(p.time_s, 0)) }; },
    compute: function (p) { var intensity = p.running ? p.fuel * p.oxygenRatio / 21 / 100 : 0; return { result: { intensity: intensity, burnedFuel: Math.min(p.fuel, intensity * p.time_s / 10), state: intensity > 0 ? '燃烧中' : '未燃烧' }, componentProps: { flame: { active: p.running, intensity: intensity }, 'alcohol-lamp': { fuel: p.fuel, active: p.running } }, time: p.time_s }; }
  });
  register({
    id: 'chemistry-heating-reaction', subject: '化学', title: '加热反应控制器', components: ['reaction-beaker', 'electric-heater', 'thermometer'], defaults: { power_W: 400, time_s: 0, reactant_g: 10, running: false }, fields: ['power_W', 'time_s', 'reactant_g', 'running'],
    normalize: function (p) { return { power_W: clamp(num(p.power_W, 400), 0, 2000), time_s: Math.max(0, num(p.time_s, 0)), reactant_g: Math.max(0, num(p.reactant_g, 10)), running: Boolean(p.running) }; },
    compute: function (p) { var progress = p.running ? clamp(p.power_W * p.time_s / 100000, 0, 1) : 0; return { result: { temperature_C: 20 + progress * 80, progress: progress, remaining_g: p.reactant_g * (1 - progress) }, componentProps: { 'electric-heater': { power: p.power_W }, thermometer: { temperature: 20 + progress * 80 }, 'reaction-beaker': { reactionProgress: progress } }, time: p.time_s }; }
  });

  global.COMPONENT_CONTROLLERS = {
    create: create,
    get: function (id) { return registry[id]; },
    list: function (subject) { return Object.keys(registry).map(function (id) { return registry[id]; }).filter(function (d) { return !subject || d.subject === subject; }); },
    has: function (id) { return Boolean(registry[id]); },
    registry: registry
  };
})(window);
