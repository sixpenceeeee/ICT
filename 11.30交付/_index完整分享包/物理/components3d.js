/* COMPONENTS3D — generated-page bridge for the teammate's 3D apparatus library. */
(function (global) {
  'use strict';
  async function prepareContainer(target) {
    var container = typeof target === 'string' ? document.querySelector(target) : target;
    if (!container) throw new Error('3D 器材挂载容器不存在');
    var stage = container.closest ? container.closest('.component3d-stage') : null;
    var layoutHost = container.closest ? (stage || container.closest('[data-components3d-stage]') ||
      container.closest('.stoich-stage') || container.closest('.exp-canvas-box')) : null;
    var host = container.closest ? (container.closest('.exp-canvas-box') || layoutHost || stage) : layoutHost;
    var plot = stage && stage.closest ? stage.closest('.physics-plot') : null;
    var physicsStage = stage && stage.closest ? stage.closest('.physics-stage') : null;
    var syncViewport = function () {
      if (!host || !container || !document.documentElement.contains(host)) return;
      var hostRect = host.getBoundingClientRect();
      if (hostRect.width < 2 || hostRect.height < 2) return;
      var width = Math.round(hostRect.width);
      var height = Math.round(hostRect.height);
      if (physicsStage) {
        physicsStage.style.setProperty('position', 'relative', 'important');
        physicsStage.style.setProperty('width', width + 'px', 'important');
        physicsStage.style.setProperty('height', height + 'px', 'important');
      }
      if (plot) {
        plot.style.setProperty('position', 'relative', 'important');
        plot.style.setProperty('width', width + 'px', 'important');
        plot.style.setProperty('height', height + 'px', 'important');
      }
      if (stage) {
        stage.style.setProperty('position', 'absolute', 'important');
        stage.style.setProperty('inset', '0', 'important');
        stage.style.setProperty('width', width + 'px', 'important');
        stage.style.setProperty('height', height + 'px', 'important');
        stage.style.setProperty('min-height', '0', 'important');
      }
      container.style.setProperty('position', 'absolute', 'important');
      container.style.setProperty('left', '0', 'important');
      container.style.setProperty('top', '0', 'important');
      container.style.setProperty('right', '0', 'important');
      container.style.setProperty('bottom', '0', 'important');
      container.style.setProperty('width', width + 'px', 'important');
      container.style.setProperty('height', height + 'px', 'important');
      container.style.setProperty('inset', '0', 'important');
      container.style.setProperty('z-index', '1', 'important');
      container.style.setProperty('opacity', '1', 'important');
      container.style.setProperty('pointer-events', 'auto', 'important');
      container.style.setProperty('overflow', 'hidden', 'important');
    };
    syncViewport();
    global.setTimeout(syncViewport, 0);
    global.setTimeout(syncViewport, 100);
    var resizeObserver = null;
    if (global.ResizeObserver) {
      resizeObserver = new ResizeObserver(syncViewport);
      resizeObserver.observe(host);
      if (stage) resizeObserver.observe(stage);
      container.__components3dResizeObserver = resizeObserver;
    }
    await new Promise(function (resolve) {
      var started = Date.now();
      var waitForLayout = function () {
        syncViewport();
        var rect = (host || layoutHost || container).getBoundingClientRect();
        if ((rect.width > 2 && rect.height > 2) || Date.now() - started > 2000) {
          resolve();
          return;
        }
        if (global.requestAnimationFrame) global.requestAnimationFrame(waitForLayout);
        else global.setTimeout(waitForLayout, 16);
      };
      waitForLayout();
    });
    return {container: container, stage: stage, host: host, resizeObserver: resizeObserver};
  }

  async function mountGalleryExperiment(target, spec) {
    var lib = global.__ZL_STANDALONE_LAB__;
    if (!lib) throw new Error('3D 器材运行时未加载');
    if (typeof lib.mountById !== 'function') throw new Error('3D 完整实验运行时未加载');
    var prepared = await prepareContainer(target);
    var experimentId = spec.experimentSceneId || spec.id;
    var experiment = lib.catalog && Array.isArray(lib.catalog.experiments) ?
      lib.catalog.experiments.find(function (entry) { return entry && entry.sceneId === experimentId; }) : null;
    var state = await lib.mountById(experimentId, prepared.container, {
      initialParams: Object.assign({}, spec.initialParams || {}, spec.props || {}),
      time: typeof spec.time === 'number' ? spec.time : 0,
      running: false,
      showGuides: false,
      onChange: spec.onChange,
      onTime: spec.onTime
    });
    prepared.container.dataset.components3dMounted = 'true';
    prepared.container.dataset.components3dMode = 'complete-experiment';
    prepared.container.dataset.components3dScene = experimentId;
    prepared.container.dataset.components3dIds = experiment && Array.isArray(experiment.sharedApparatus) ?
      experiment.sharedApparatus.map(function (name) { return name; }).join(',') : '';
    if (state && typeof state.setProps !== 'function' && typeof state.setParams === 'function') {
      state.setProps = state.setParams;
    }
    var originalUnmount = state && state.unmount;
    if (state && typeof originalUnmount === 'function') {
      state.unmount = function () {
        if (prepared.resizeObserver) prepared.resizeObserver.disconnect();
        return originalUnmount();
      };
    }
    return state;
  }

  function createProceduralFallbackModule(item, React) {
    var id = String((item && (item.id || item.component || item.name || item.role)) || '').toLowerCase();
    function mesh(geometry, material, props) {
      return React.createElement('mesh', props || {}, [
        React.createElement(geometry[0], {key: 'geometry', args: geometry[1]}),
        React.createElement(material[0], Object.assign({key: 'material'}, material[1] || {}))
      ]);
    }
    var Component = function ProceduralComponent(props) {
      props = props || {};
      var p = Object.assign({}, props.p || {}, props);
      var time = Number(p.time != null ? p.time : (p.seconds != null ? p.seconds : 0));
      var active = p.running !== false;
      var value = Number(p.value == null ? 0 : p.value);
      var maxValue = Math.max(0.01, Number(p.max == null ? 10 : p.max));
      var children = [];
      if (/bench|table|实验台/.test(id)) {
        children.push(mesh(['boxGeometry', [5.8, 0.22, 3.5]], ['meshStandardMaterial', {color: '#56636b', roughness: .72}], {position: [0, 0.12, 0]}));
      } else if (/dynamometer|spring.*scale|测力计/.test(id)) {
        var ratio = Math.max(0, Math.min(1, value / maxValue));
        children.push(mesh(['boxGeometry', [.38, 1.65, .18]], ['meshStandardMaterial', {color: '#e7e1cc', roughness: .8}], {position: [0, .9, 0]}));
        children.push(mesh(['cylinderGeometry', [.025, .025, 1.1, 12]], ['meshStandardMaterial', {color: '#b54e3c'}], {position: [-.08, .72, .11], rotation: [0, 0, -.72 + ratio * 1.44]}));
        children.push(mesh(['sphereGeometry', [.07, 16, 10]], ['meshStandardMaterial', {color: '#b54e3c'}], {position: [-.08 + ratio * .16, .72, .13]}));
      } else if (/hooked|weight|钩码/.test(id)) {
        var count = Math.max(1, Math.min(12, Math.round(Number(p.count == null ? 1 : p.count))));
        for (var wi = 0; wi < count; wi += 1) {
          children.push(mesh(['boxGeometry', [.28, .18, .28]], ['meshStandardMaterial', {color: '#333b43', metalness: .45, roughness: .55}], {key: 'weight-' + wi, position: [0, .16 + wi * .2, 0]}));
        }
      } else if (/vessel|beaker|烧杯|container/.test(id)) {
        children.push(mesh(['cylinderGeometry', [.72, .72, 1.55, 40, 1, true]], ['meshPhysicalMaterial', {color: '#9dc6d0', transparent: true, opacity: .28, roughness: .12, transmission: .12}], {position: [0, .82, 0]}));
        children.push(mesh(['torusGeometry', [.72, .025, 16, 40]], ['meshStandardMaterial', {color: '#b9e1e8', transparent: true, opacity: .78}], {position: [0, 1.6, 0]}));
      } else if (/liquid|water|solution|水|液/.test(id)) {
        var fill = Math.max(.08, Math.min(1, Number(p.fill == null ? 1 : p.fill)));
        children.push(mesh(['cylinderGeometry', [.61, .61, .88 * fill, 36]], ['meshPhysicalMaterial', {color: '#4fabc5', transparent: true, opacity: .72, roughness: .2}], {position: [0, .44 * fill, 0]}));
      } else if (/gauze|mesh|石棉|垫圈/.test(id)) {
        children.push(mesh(['cylinderGeometry', [.82, .82, .07, 40]], ['meshStandardMaterial', {color: '#d4d0bb', roughness: .9}], {position: [0, .04, 0]}));
      } else if (/lamp|酒精灯/.test(id)) {
        children.push(mesh(['cylinderGeometry', [.33, .42, .28, 28]], ['meshStandardMaterial', {color: '#b6b2a2', roughness: .5}], {position: [0, .14, 0]}));
        children.push(mesh(['cylinderGeometry', [.12, .08, .22, 20]], ['meshStandardMaterial', {color: '#6d6b61', roughness: .55}], {position: [0, .39, 0]}));
      } else if (/flame|火焰/.test(id)) {
        var flicker = .92 + Math.sin(time * 8) * .08;
        children.push(mesh(['coneGeometry', [.22 * flicker, .72 * flicker, 24]], ['meshBasicMaterial', {color: '#ffc45b', transparent: true, opacity: .9}], {position: [0, .38 * flicker, 0]}));
      } else if (/thermometer|温度计/.test(id)) {
        children.push(mesh(['cylinderGeometry', [.035, .035, 2.7, 16]], ['meshStandardMaterial', {color: '#c76e54'}], {position: [0, 1.35, 0]}));
        children.push(mesh(['sphereGeometry', [.13, 20, 14]], ['meshStandardMaterial', {color: '#c76e54'}], {position: [0, .04, 0]}));
      } else if (/tripod|stand|架/.test(id)) {
        children.push(mesh(['cylinderGeometry', [.035, .035, 1.0, 12]], ['meshStandardMaterial', {color: '#303b43', metalness: .55}], {position: [0, .5, 0]}));
        children.push(mesh(['cylinderGeometry', [.03, .03, 1.0, 12]], ['meshStandardMaterial', {color: '#303b43', metalness: .55}], {position: [-.42, .5, .18], rotation: [0, 0, -.35]}));
        children.push(mesh(['cylinderGeometry', [.03, .03, 1.0, 12]], ['meshStandardMaterial', {color: '#303b43', metalness: .55}], {position: [.42, .5, .18], rotation: [0, 0, .35]}));
      } else {
        children.push(mesh(['boxGeometry', [.5, .5, .5]], ['meshStandardMaterial', {color: '#a67856', roughness: .8}]));
      }
      return React.createElement('group', null, children);
    };
    return {Component: Component, __proceduralFallback: true};
  }

  // 组件目录没有收录的器材/现象走这个受控 Three.js 兜底。
  // 生成页只能声明几何类型和参数，仍由统一 R3F/Three.js 运行时创建，
  // 避免模型在页面里另起一套 renderer，造成黑屏、覆盖或滚动错位。
  function createCustomThreeModule(item, React) {
    var custom = Object.assign({}, item && item.custom || {});
    var kind = String(custom.type || custom.kind || 'sphere').toLowerCase();
    var baseColor = custom.color || '#8cc7d8';
    var opacity = custom.opacity == null ? 0.82 : Number(custom.opacity);
    var transparent = opacity < 1 || !!custom.transparent;
    var materialTag = transparent ? 'meshPhysicalMaterial' : 'meshStandardMaterial';
    var materialProps = {
      color: baseColor, transparent: transparent, opacity: opacity,
      roughness: custom.roughness == null ? 0.42 : Number(custom.roughness),
      metalness: custom.metalness == null ? 0.05 : Number(custom.metalness)
    };
    function mesh(geometryTag, args, props) {
      return React.createElement('mesh', props || {}, [
        React.createElement(geometryTag, {key: 'geometry', args: args}),
        React.createElement(materialTag, Object.assign({key: 'material'}, materialProps))
      ]);
    }
    function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }
    var Component = function CustomThreeComponent(props) {
      props = props || {};
      var p = Object.assign({}, custom, props.p || {}, props);
      var time = Number(p.time || 0);
      var children = [];
      if (kind === 'bubbles' || kind === 'bubble') {
        var count = clamp(Math.round(Number(p.count == null ? 16 : p.count) * (active ? 1 : 0.18)), 1, 80);
        var radius = Number(p.radius == null ? 0.045 : p.radius);
        var spread = Number(p.spread == null ? 0.42 : p.spread);
        var height = Number(p.height == null ? 1.2 : p.height);
        var speed = Number(p.speed == null ? 0.65 : p.speed);
        for (var i = 0; i < count; i += 1) {
          var phase = (i * 0.618 + time * speed * 0.12) % 1;
          var wobble = Math.sin(time * speed + i * 1.73) * spread * 0.22;
          children.push(mesh('sphereGeometry', [radius * (0.75 + (i % 4) * 0.08), 12, 8], {
            key: 'bubble-' + i,
            position: [wobble + Math.sin(i * 2.1) * spread * 0.35, phase * height, Math.cos(i * 1.7) * spread * 0.35]
          }));
        }
      } else if (kind === 'vapor' || kind === 'steam') {
        var wisps = clamp(Math.round(Number(p.count == null ? 7 : p.count) * (active ? 1 : 0.35)), 2, 24);
        var vaporHeight = Number(p.height == null ? 1.1 : p.height);
        for (var j = 0; j < wisps; j += 1) {
          var t = (j / Math.max(1, wisps - 1) + time * Number(p.speed == null ? 0.08 : p.speed)) % 1;
          var drift = Math.sin(time * 0.7 + j * 1.9) * Number(p.spread == null ? 0.26 : p.spread);
          children.push(mesh('sphereGeometry', [Number(p.radius == null ? 0.12 : p.radius) * (1 - t * 0.35), 14, 10], {
            key: 'vapor-' + j,
            position: [drift + j * 0.025, t * vaporHeight, Math.cos(j * 1.4) * 0.08],
            scale: [1.2, 0.78, 1.2]
          }));
        }
      } else if (kind === 'box') {
        children.push(mesh('boxGeometry', [Number(p.width || p.size || 0.5), Number(p.height || p.size || 0.5), Number(p.depth || p.size || 0.5)], {}));
      } else if (kind === 'cylinder') {
        children.push(mesh('cylinderGeometry', [Number(p.radius || 0.3), Number(p.bottomRadius || p.radius || 0.3), Number(p.height || 0.8), 32], {}));
      } else if (kind === 'cone') {
        children.push(mesh('coneGeometry', [Number(p.radius || 0.25), Number(p.height || 0.8), 28], {}));
      } else if (kind === 'torus') {
        children.push(mesh('torusGeometry', [Number(p.radius || 0.35), Number(p.tube || 0.045), 16, 48], {}));
      } else {
        children.push(mesh('sphereGeometry', [Number(p.radius || p.size || 0.28), 24, 16], {}));
      }
      return React.createElement('group', null, children);
    };
    return {Component: Component, __customThree: true};
  }

  // Reusable local connection ports.  The apparatus library predates the
  // assembly runtime and therefore does not expose ports from every module.
  // Keeping the registry here makes the contract portable: generated pages
  // only need component ids and port names, not a copy of the gallery.
  var APPARATUS_PORTS = {
    'lab-bench': {surface: {at: [0, 0.08, 0], normal: [0, 1, 0]}},
    'chem-stand': {
      base: {at: [0, 0, 0], normal: [0, 1, 0]},
      clampMount: {at: [1.05, 0.66, 0], normal: [0, -1, 0]}
    },
    'electrolysis-cell': {
      standMount: {at: [0, 0, 0], normal: [0, -1, 0]},
      liquid: {at: [0, 0.04, 0], normal: [0, 1, 0]},
      leftOutlet: {at: [-0.1, 0.48, 0], normal: [0, 1, 0]},
      rightOutlet: {at: [0.1, 0.48, 0], normal: [0, 1, 0]},
      leftTerminal: {at: [-0.1, 0.48, 0], normal: [0, 1, 0]},
      rightTerminal: {at: [0.1, 0.48, 0], normal: [0, 1, 0]}
    },
    'graduated-cylinder': {
      mouth: {at: [0, 0, 0], normal: [0, -1, 0]},
      tubeInlet: {at: [0, 0, 0], normal: [0, -1, 0]}
    },
    'glass-tube': {
      endA: {at: [-0.8, 0.9, 0]},
      endB: {at: [0.8, 0.4, 0]}
    },
    'test-tube-clamp': {
      standMount: {at: [0, 0, 0], normal: [0, -1, 0]},
      grip: {at: [0, 0.15, 0], normal: [0, 0, 1]}
    },
    'power-supply': {
      positive: {at: [-0.45, 0.25, 0], normal: [0, 0, 1]},
      negative: {at: [0.45, 0.25, 0], normal: [0, 0, 1]}
    },
    'copper-wire': {
      endA: {at: [-0.9, 0.15, 0.2]},
      endB: {at: [0.95, 0.15, 0]}
    },
    'liquid-fill': {container: {at: [0, 0, 0]}},
    'particle-cloud': {container: {at: [0, 0, 0]}},
    'label-badge': {target: {at: [0, 0, 0]}}
  };

  function rotatePortVector(vector, rotation) {
    var v = Array.isArray(vector) ? vector : [0, 0, 0];
    var r = Array.isArray(rotation) ? rotation : [0, 0, 0];
    var x = Number(v[0] || 0), y = Number(v[1] || 0), z = Number(v[2] || 0);
    var sx = Math.sin(Number(r[0] || 0)), cx = Math.cos(Number(r[0] || 0));
    var sy = Math.sin(Number(r[1] || 0)), cy = Math.cos(Number(r[1] || 0));
    var sz = Math.sin(Number(r[2] || 0)), cz = Math.cos(Number(r[2] || 0));
    var y1 = y * cx - z * sx, z1 = y * sx + z * cx;
    var x2 = x * cy + z1 * sy, z2 = -x * sy + z1 * cy;
    return [x2 * cz - y1 * sz, x2 * sz + y1 * cz, z2];
  }

  function normalizePort(port) {
    if (Array.isArray(port)) return {at: port};
    if (!port || !Array.isArray(port.at)) return null;
    return port;
  }

  function portDefinition(item, name) {
    var ports = item && item.ports;
    if (!ports || typeof ports !== 'object') ports = APPARATUS_PORTS[item && item.id] || {};
    return normalizePort(ports[name]);
  }

  async function mountAssembly(target, spec) {
    var lib = global.__ZL_STANDALONE_LAB__;
    if (!lib) throw new Error('3D 器材运行时未加载');
    spec = spec || {};
    if (spec.experimentSceneId) return mountGalleryExperiment(target, spec);
    var container = typeof target === 'string' ? document.querySelector(target) : target;
    if (!container) throw new Error('3D 器材挂载容器不存在');
    var stage = container.closest ? container.closest('.component3d-stage') : null;
    var layoutHost = container.closest ? (stage || container.closest('[data-components3d-stage]') ||
      container.closest('.stoich-stage') || container.closest('.exp-canvas-box')) : null;
    var host = container.closest ? (container.closest('.exp-canvas-box') || layoutHost || stage) : layoutHost;
    var plot = stage && stage.closest ? stage.closest('.physics-plot') : null;
    var physicsStage = stage && stage.closest ? stage.closest('.physics-stage') : null;
    // 先把挂载点放回演示卡片自己的定位上下文。旧版实现过早挂载，
    // stage 尚未完成布局时 Three.js 会拿到 0×0 视口，随后只能靠 fixed
    // 覆盖页面来“补救”，这正是滚动后覆盖结果区的根因。
    var syncViewport = function () {
      if (!host || !container || !document.documentElement.contains(host)) return;
      var hostRect = host.getBoundingClientRect();
      if (hostRect.width < 2 || hostRect.height < 2) return;
      var width = Math.round(hostRect.width);
      var height = Math.round(hostRect.height);
      if (physicsStage) {
        physicsStage.style.setProperty('position', 'relative', 'important');
        physicsStage.style.setProperty('width', width + 'px', 'important');
        physicsStage.style.setProperty('height', height + 'px', 'important');
      }
      if (plot) {
        plot.style.setProperty('position', 'relative', 'important');
        plot.style.setProperty('width', width + 'px', 'important');
        plot.style.setProperty('height', height + 'px', 'important');
      }
      if (stage) {
        stage.style.setProperty('position', 'absolute', 'important');
        stage.style.setProperty('inset', '0', 'important');
        stage.style.setProperty('width', width + 'px', 'important');
        stage.style.setProperty('height', height + 'px', 'important');
        stage.style.setProperty('min-height', '0', 'important');
      }
      container.style.setProperty('position', 'absolute', 'important');
      container.style.setProperty('left', '0', 'important');
      container.style.setProperty('top', '0', 'important');
      container.style.setProperty('right', '0', 'important');
      container.style.setProperty('bottom', '0', 'important');
      container.style.setProperty('width', width + 'px', 'important');
      container.style.setProperty('height', height + 'px', 'important');
      container.style.setProperty('inset', '0', 'important');
      container.style.setProperty('z-index', '1', 'important');
      container.style.setProperty('opacity', '1', 'important');
      container.style.setProperty('pointer-events', 'auto', 'important');
      container.style.setProperty('overflow', 'hidden', 'important');
    };
    syncViewport();
    global.setTimeout(syncViewport, 0);
    global.setTimeout(syncViewport, 100);
    if (global.ResizeObserver) {
      var resizeObserver = new ResizeObserver(syncViewport);
      resizeObserver.observe(host);
      if (stage) resizeObserver.observe(stage);
      container.__components3dResizeObserver = resizeObserver;
    }
    await new Promise(function (resolve) {
      var started = Date.now();
      var waitForLayout = function () {
        syncViewport();
        var rect = (host || layoutHost || container).getBoundingClientRect();
        if ((rect.width > 2 && rect.height > 2) || Date.now() - started > 2000) {
          resolve();
          return;
        }
        if (global.requestAnimationFrame) global.requestAnimationFrame(waitForLayout);
        else global.setTimeout(waitForLayout, 16);
      };
      waitForLayout();
    });
    // 生成页的演示区内部使用 grid + absolute stage。首次挂载时，
    // absolute 容器可能拿到 0 高度，导致 R3F/Three.js 创建 0×0 canvas。
    // 从可见的演示盒回填尺寸，保证相机和 WebGL 渲染器有真实视口。
    if (container.clientHeight < 2 || container.clientWidth < 2) {
      var fallbackHost = layoutHost;
      var rect = fallbackHost && fallbackHost.getBoundingClientRect ? fallbackHost.getBoundingClientRect() : null;
      if (rect && rect.width > 2 && rect.height > 2) {
        container.style.width = Math.round(rect.width) + 'px';
        container.style.height = Math.round(rect.height) + 'px';
      }
    }
    var fallback = container.querySelector('.component3d-a11y-canvas');
    if (fallback && fallback.getContext) {
      var ctx = fallback.getContext('2d');
      fallback.width = Math.max(320, container.clientWidth || 640);
      fallback.height = Math.max(220, container.clientHeight || 360);
      ctx.fillStyle = '#e8f3f8'; ctx.fillRect(0, 0, fallback.width, fallback.height);
      ctx.strokeStyle = '#c4dce8'; ctx.lineWidth = 1;
      for (var gx = 0; gx < fallback.width; gx += 40) { ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, fallback.height); ctx.stroke(); }
      for (var gy = 0; gy < fallback.height; gy += 40) { ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(fallback.width, gy); ctx.stroke(); }
      ctx.fillStyle = '#265274'; ctx.font = '600 16px Microsoft YaHei, sans-serif';
      ctx.fillText('3D 实验器材正在加载…', 20, 30);
    }
    var items = Array.isArray(spec.components) ? spec.components.slice() : [];
    var anchors = spec.anchors || {};
    var coordinateFrame = spec.coordinateFrame || {};
    var frameOrigin = Array.isArray(coordinateFrame.originAt) ? coordinateFrame.originAt : [0, 0, 0];
    function add3(a, b) {
      a = Array.isArray(a) ? a : [0, 0, 0];
      b = Array.isArray(b) ? b : [0, 0, 0];
      return [Number(a[0] || 0) + Number(b[0] || 0), Number(a[1] || 0) + Number(b[1] || 0), Number(a[2] || 0) + Number(b[2] || 0)];
    }
    function sub3(a, b) {
      a = Array.isArray(a) ? a : [0, 0, 0];
      b = Array.isArray(b) ? b : [0, 0, 0];
      return [Number(a[0] || 0) - Number(b[0] || 0), Number(a[1] || 0) - Number(b[1] || 0), Number(a[2] || 0) - Number(b[2] || 0)];
    }
    var placedById = Object.create(null);
    var placedByKey = Object.create(null);
    var portConnections = [];
    var portFallbacks = [];
    function instanceKey(item, index) {
      return String(item.instanceId || item.key || item.id || 'component') + '#' + index;
    }
    function findPlaced(ref, explicitKey) {
      if (explicitKey && placedByKey[explicitKey]) return placedByKey[explicitKey];
      if (ref && placedByKey[ref]) return placedByKey[ref];
      return ref && placedById[ref];
    }
    function worldPort(item, name) {
      var port = portDefinition(item, name);
      if (!port || !Array.isArray(item.at)) return null;
      return add3(item.at, rotatePortVector(port.at, item.rotation));
    }
    function resolveAssemblyPosition(item, index) {
      item = Object.assign({}, item || {});
      item._instanceKey = instanceKey(item, index);
      if (!item.ports) item.ports = APPARATUS_PORTS[item.id] || undefined;
      var base = null;
      var mode = 'anchor';
      var links = Array.isArray(item.portConnections) ? item.portConnections : [];
      if (links.length) {
        var first = links[0] || {};
        var firstParent = findPlaced(first.target || first.parent || first.connectsTo, first.targetInstance || first.parentInstance);
        var firstParentPort = worldPort(firstParent, first.targetPort || first.parentPort || 'mount');
        var firstChildPort = portDefinition(item, first.port || first.childPort || 'endA');
        if (firstParentPort && firstChildPort) {
          if (links.length >= 2) {
            var second = links[1] || {};
            var secondParent = findPlaced(second.target || second.parent || second.connectsTo, second.targetInstance || second.parentInstance);
            var secondParentPort = worldPort(secondParent, second.targetPort || second.parentPort || 'mount');
            var secondChildPort = portDefinition(item, second.port || second.childPort || 'endB');
            if (secondParentPort && secondChildPort &&
                (item.id === 'glass-tube' || item.id === 'copper-wire')) {
              var pointProps = Object.assign({}, item.props || {});
              pointProps.points = [firstParentPort, secondParentPort];
              item.props = pointProps;
              base = [0, 0, 0];
              item.portWorldPoints = true;
              mode = 'multi-port-path';
            } else {
              portFallbacks.push(item._instanceKey + ':second-port-unavailable');
            }
          } else {
            base = sub3(firstParentPort, rotatePortVector(firstChildPort.at, item.rotation));
            mode = 'port-snap';
          }
        } else {
          portFallbacks.push(item._instanceKey + ':first-port-unavailable');
        }
      }
      if (!base && (item.parent || item.parentRef || Array.isArray(item.connectsTo))) {
        var parentRef = item.parent || item.parentRef || (Array.isArray(item.connectsTo) && item.connectsTo[0]);
        var parent = findPlaced(parentRef, item.parentInstance || item.parentKey);
        var parentPort = worldPort(parent, item.parentPort || 'mount');
        var childPort = portDefinition(item, item.childPort || 'mount');
        if (parentPort && childPort && item.portSnap !== false) {
          base = sub3(parentPort, rotatePortVector(childPort.at, item.rotation));
          mode = 'port-snap';
        } else if ((item.parentPort || item.childPort || item.portSnap === true) && !base) {
          portFallbacks.push(item._instanceKey + ':parent-child-port-unavailable');
        }
      }
      if (!base && Array.isArray(item.at)) base = item.at;
      if (!base && item.anchor && Array.isArray(anchors[item.anchor])) base = anchors[item.anchor];
      if (!base && item.id === 'lab-bench' && Array.isArray(anchors.bench)) base = anchors.bench;
      if (!base) return item;
      var offset = item.offset || item.mountOffset || [0, 0, 0];
      var resolvedAt = item.portWorldPoints ? [0, 0, 0] : add3(base, offset);
      if (!item.coordinateResolved && !item.portWorldPoints) resolvedAt = add3(frameOrigin, resolvedAt);
      var resolved = Object.assign({}, item, {at: resolvedAt, coordinateResolved: true, assemblyConnection: mode});
      placedByKey[resolved._instanceKey] = resolved;
      if (resolved.instanceId) placedByKey[resolved.instanceId] = resolved;
      if (resolved.key) placedByKey[resolved.key] = resolved;
      if (!placedById[resolved.id]) placedById[resolved.id] = resolved;
      if (mode === 'port-snap' || mode === 'multi-port-path') portConnections.push(resolved._instanceKey + ':' + mode);
      return resolved;
    }
    if (Array.isArray(spec.assembly)) {
      items = spec.assembly.map(function (item, index) {
        item = typeof item === 'string' ? {id: item} : Object.assign({}, item || {});
        if (item.component && !item.id) item.id = item.component;
        return resolveAssemblyPosition(item, index);
      });
    }
    // A contract may use an explicit `connections` list instead of decorating
    // every component. Convert it to the same per-item representation.
    if (Array.isArray(spec.connections) && spec.connections.length) {
      var byKey = Object.create(null);
      items.forEach(function (item) { byKey[item.instanceId || item.id] = item; });
      spec.connections.forEach(function (connection) {
        var child = byKey[connection.child || connection.to];
        if (!child) return;
        child.portConnections = (child.portConnections || []).concat([{
          target: connection.parent || connection.from,
          targetPort: connection.parentPort || connection.fromPort,
          port: connection.childPort || connection.toPort
        }]);
      });
      // Re-resolve only contracts that opted into the explicit connection
      // list; legacy anchor-only contracts remain unchanged.
      if (spec.portConnectionPolicy === 'ports-required') {
        var rePlacedById = placedById;
        var rePlacedByKey = placedByKey;
        items = items.map(function (item, index) {
          if (!item.portConnections || !item.portConnections.length) return item;
          placedById = rePlacedById;
          placedByKey = rePlacedByKey;
          return resolveAssemblyPosition(item, index);
        });
      }
    }
    if (portConnections.length) container.dataset.components3dPortConnections = portConnections.join(',');
    if (portFallbacks.length) container.dataset.components3dPortFallbacks = portFallbacks.join(',');
    container.dataset.components3dAssemblyMode = portConnections.length ? 'port-snap' : 'anchor-fallback';
    // custom 是缺失器材/动态现象的声明式 Three.js 兜底，例如：
    // {type:'bubbles', count:20, height:1.1, color:'#b8e8f2'}。
    // 它与独立器材共用同一个相机、光照、参数和生命周期。
    if (Array.isArray(spec.custom)) {
      items = items.concat(spec.custom.map(function (custom, index) {
        return {
          id: '__custom-three-' + index,
          custom: custom || {},
          props: custom && custom.props || {},
          at: custom && Array.isArray(custom.at) ? custom.at.slice() : undefined,
          rotation: custom && custom.rotation,
          scale: custom && custom.scale
        };
      }));
    }
    if (!items.length) throw new Error('3D 装配场景没有器材');
    // standalone gallery 的运行时会在 mountApparatus() 内注入 scene-shell、
    // labels 和 canvas 的工作区样式。
    if (typeof lib.ensureWorkspaceStyles === 'function') lib.ensureWorkspaceStyles();
    var React = lib.React;
    var fallbackIds = [];
    var modules = await Promise.all(items.map(async function (item) {
      if (item && item.custom) return createCustomThreeModule(item, React);
      try {
        var loaded = await lib.loadApparatus(item.id);
        if (loaded && (loaded.Component || loaded.default)) return loaded;
        throw new Error('组件模块没有导出Component');
      } catch (error) {
        if (spec.strictComponents === true) {
          throw new Error('严格装配模式：组件加载失败 ' + item.id + '：' + error.message);
        }
        fallbackIds.push(item.id);
        return createProceduralFallbackModule(item, React);
      }
    }));
    if (fallbackIds.length) container.dataset.components3dProceduralFallback = fallbackIds.join(',');
    container.dataset.components3dModules = modules.map(function (mod, index) {
      return (items[index] && items[index].id || '?') + ':' + Boolean(mod && (mod.Component || mod.default));
    }).join(',');
    var Assembly = function Assembly(sceneProps) {
      sceneProps = sceneProps || {};
      var sceneState = Object.assign({}, sceneProps.p || sceneProps || {});
      // 动态粒子组件的契约要求 time 是可变 ref（而不是 number）。
      // 页面控制器仍以数字 time 更新，这里在组装层转换成共享时钟，
      // 避免 particle-cloud / vapor-stream 在渲染帧中读取 e.current 时崩溃。
      var animationTime = React.useRef(0);
      animationTime.current = Number(sceneState.time) || 0;
      delete sceneState.__showBench;
      var componentProps = sceneState.componentProps || {};
      delete sceneState.componentProps;
      var audit = global.__ENABLE_ASSEMBLY_AUDIT__ ? [] : null;
      React.useEffect(function () {
        if (audit) container.__assemblyAudit = audit;
      });
      return React.createElement('group', null,
        modules.map(function (mod, index) {
        var item = items[index] || {};
        var Component = mod.Component || mod.default;
        if (!Component) return null;
        // Prefer instance-scoped props so two components with the same id
        // (for example the hydrogen and oxygen cylinders) do not overwrite
        // each other. Keep the id lookup for legacy controllers.
        var dynamicProps = componentProps[item.instanceId] || componentProps[item._instanceKey] || componentProps[item.id] || {};
        var props = Object.assign({}, item.props || {}, sceneState, dynamicProps);
        props.p = Object.assign({}, sceneState, props.p || {}, item.props && item.props.p || {});
        if (sceneProps.time !== undefined || sceneState.time !== undefined) props.time = animationTime;
        if (sceneProps.guides !== undefined) props.guides = sceneProps.guides;
        if (sceneProps.change) props.onChange = sceneProps.change;
        if (sceneProps.drag) props.drag = sceneProps.drag;
        if (sceneProps.release) props.release = sceneProps.release;
        // Static assembly coordinates are defaults only. A controller may
        // update a component's position (for example the spring pointer as
        // the extension changes), so never overwrite dynamic `at` here.
        if (item.at && dynamicProps.at === undefined) props.at = item.at;
        if (spec.id === 'physics-average-speed') {
          var distance = Math.max(0.2, Math.min(2.6, Number(sceneState.distance) || 1.2));
          var speed = Math.max(0.1, Number(sceneState.cartSpeed) || 0.6);
          var slopeAngle = Math.max(0.05, Math.min(0.35, Number(sceneState.slopeAngle) || 0.14));
          var seconds = Math.max(0, Number(sceneState.seconds) || 0);
          var progress = Math.max(0, Math.min(1, seconds / Math.max(0.1, distance / speed)));
          // tilted-ramp 的承载面位于自身原点 y=0.49 左右；小车组件
          // 的车轮最低点约在自身原点 y=0.16，因此必须先求斜面高度，
          // 再减去车轮半径，不能继续使用固定的悬空高度。
          var cartX = -1.25 + progress * 2.5;
          var rampSurfaceY = 0.49 - cartX * Math.tan(slopeAngle);
          var cartY = rampSurfaceY - 0.16;
          if (item.id === 'tilted-ramp') props.angle = slopeAngle;
          if (item.id === 'metric-rail-scale') {
            props.rotation = [0, 0, -slopeAngle];
            // 刻度尺是读数参照物，放在轨道侧边，避免穿过车体和车轮。
            props.z = 0.62;
          }
          if (item.id === 'dynamics-cart') {
            props.at = [cartX, cartY, 0];
            props.rotation = [0, 0, -slopeAngle];
            props.travel = progress * distance;
          }
          if (item.id === 'photogate') {
            props.at = [1.15, 0.49 - 1.15 * Math.tan(slopeAngle), 0];
            props.rotation = [0, 0, -slopeAngle];
            props.blocked = progress >= 0.96;
          }
          if (item.id === 'stopwatch') props.seconds = seconds;
        }
        if (item.rotation) props.rotation = item.rotation;
        if (item.scale !== undefined) props.scale = item.scale;
        if (audit) {
          var observed = {};
          ['at', 'rotation', 'scale', 'r', 'width', 'size', 'length', 'direction', 'value',
            'max', 'stretch', 'count', 'level', 'height', 'capacity', 'radius',
            'points', 'from', 'to', 'visible'].forEach(function (key) {
            if (props[key] !== undefined) observed[key] = props[key];
          });
          audit.push({id: item.id, instance: item.instanceId || item.id, props: observed});
        }
        var key = item._instanceKey || item.id + '-' + index;
        if (spec.onInstanceHover && /^meter[AB]$/.test(item.instanceId)) {
          return React.createElement('group', {
            key: key,
            onPointerOver: function () { spec.onInstanceHover(item.instanceId); },
            onPointerOut: function () { spec.onInstanceHover(null); }
          }, React.createElement(Component, props));
        }
        if (props.visible === false && /^forceOn[AB]$/.test(item.instanceId)) return null;
        return React.createElement(Component, Object.assign({key: key}, props));
      }));
    };
    function fitCamera(items) {
      var placed = items.filter(function (item) { return Array.isArray(item.at); });
      if (!placed.length) return {camera: [4.8, 3.5, 6.8], target: [0, 1.2, 0]};
      var min = [Infinity, Infinity, Infinity], max = [-Infinity, -Infinity, -Infinity];
      placed.forEach(function (item) {
        item.at.forEach(function (value, axis) {
          min[axis] = Math.min(min[axis], Number(value) || 0);
          max[axis] = Math.max(max[axis], Number(value) || 0);
        });
      });
      var center = min.map(function (value, axis) { return (value + max[axis]) / 2; });
      var span = Math.max(3.4, max.map(function (value, axis) { return value - min[axis]; }).reduce(function (a, b) { return Math.max(a, b); }, 0) + 2.2);
      return {camera: [center[0] + span * 0.82, center[1] + span * 0.58, center[2] + span * 1.28], target: [center[0], Math.max(0.65, center[1]), center[2]]};
    }
    var framing = spec.autoFitCamera ? fitCamera(items) : {camera: spec.camera || [4.8, 3.5, 6.8], target: spec.target || [0, 1.2, 0]};
    var manifest = {
      id: spec.id || 'generated-apparatus-assembly',
      defaults: Object.assign({}, spec.props || {}),
      propsSchema: [],
      camera: framing.camera,
      target: framing.target,
      environment: 'physics-lab',
      showBench: false
    };
    if (typeof lib.mountApparatus !== 'function') throw new Error('3D 组装运行时缺少 mountApparatus');
    var state;
    try {
      state = lib.mountApparatus(Assembly, manifest, container, {
        showBench: false,
        camera: manifest.camera,
        target: manifest.target,
        initialProps: Object.assign({}, (items[0] && items[0].props) || {})
      });
    } catch (error) {
      throw error;
    }
    container.dataset.components3dMounted = 'true';
    container.dataset.components3dIds = items.map(function (item) {
      return item.instanceId ? item.instanceId + '=' + item.id : item.id;
    }).join(',');
    setTimeout(function () {
      try {
        var canvas = container.querySelector('.scene-shell canvas');
        var shell = container.querySelector('.scene-shell');
        container.dataset.components3dSize = [container.clientWidth, container.clientHeight,
          shell ? shell.clientWidth : -1, shell ? shell.clientHeight : -1,
          canvas ? canvas.clientWidth : -1, canvas ? canvas.clientHeight : -1].join('x');
        if (!canvas || !canvas.width || !canvas.height) { container.dataset.components3dBlank = 'true'; return; }
        var ready = Boolean(shell && shell.dataset.sceneReady === 'true');
        var gl = canvas.getContext('webgl2', {preserveDrawingBuffer: true}) || canvas.getContext('webgl', {preserveDrawingBuffer: true});
        if (!gl) { container.dataset.components3dBlank = 'true'; return; }
        var glError = gl.getError();
        var stepX = Math.max(1, Math.floor(canvas.width / 24));
        var stepY = Math.max(1, Math.floor(canvas.height / 16));
        var visible = 0, samples = 0;
        for (var y = 0; y < canvas.height; y += stepY) {
          for (var x = 0; x < canvas.width; x += stepX) {
            var pixel = new Uint8Array(4);
            gl.readPixels(x, canvas.height - y - 1, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, pixel);
            samples++;
            if (pixel[3] > 20 && (pixel[0] > 42 || pixel[1] > 55 || pixel[2] > 68)) visible++;
          }
        }
        container.dataset.components3dPixels = visible + '/' + samples;
        container.dataset.components3dReady = String(ready);
        if (visible < Math.max(3, samples * 0.012)) container.dataset.components3dBlank = 'true';
      } catch (ignore) {}
    }, 1500);
    var unmount = state && state.unmount;
    if (state && typeof unmount === 'function') {
      state.unmount = function () {
        if (container.__components3dResizeObserver) container.__components3dResizeObserver.disconnect();
        return unmount();
      };
    }
    return state;
  }
  // Semantic lookup keeps generated pages independent from the teammate's
  // internal English ids. The actual Three.js modules remain the single
  // source of geometry and are loaded only when the page mounts a scene.
  var SEMANTIC_IDS = {
    '烧杯': 'reaction-beaker', '反应烧杯': 'reaction-beaker', '玻璃烧杯': 'glass-vessel',
    '溶液': 'liquid-fill', '液面': 'liquid-fill', '动态溶液': 'liquid-fill',
    '固体粉末': 'solid-heap', '沉淀': 'solid-heap', '固体颗粒': 'solid-heap',
    '铁片': 'metal-block', '铁块': 'metal-block', '金属片': 'metal-block',
    '铁架台': 'chem-stand', '化学铁架台': 'chem-stand', '物理铁架台': 'retort-stand',
    '试管': 'test-tube', '试管架': 'test-tube-rack', '量筒': 'graduated-cylinder',
    '滴定管': 'burette', '锥形瓶': 'conical-flask', '集气瓶': 'gas-jar',
    '导管': 'glass-tube', '酒精灯': 'alcohol-lamp', '天平': 'physical-balance',
    '培养皿': 'petri-dish', '培养箱': 'incubator', '显微镜': 'optical-microscope', '载玻片': 'glass-slide',
    '光具座': 'optical-bench', '凸透镜': 'convex-lens', '光屏': 'optical-screen',
    '蜡烛': 'optical-candle', '弹簧': 'spring-oscillator', '钩码': 'hooked-weights',
    '刻度尺': 'scale-ruler', '测力计': 'dynamometer-hook', '小车': 'dynamics-cart',
    '滑轮': 'pulley', '电流表': 'ammeter', '电压表': 'voltmeter', '电阻': 'fixed-resistor',
    '地球仪': 'earth-globe', '地球': 'earth-globe', '磁铁': 'bar-magnet'
  };
  var SCENE_PLANS = {
    'chemistry-reaction-compare': ['烧杯', '溶液', '铁片'],
    'chemistry-acid-base-titration': ['铁架台', '滴定管', '锥形瓶'],
    'chemistry-precipitation-quantitative': ['烧杯', '溶液', '固体粉末'],
    'chemistry-gas-collection': ['铁架台', '反应烧杯', '导管', '集气瓶'],
    'physics-thin-lens': ['光具座', '蜡烛', '凸透镜', '光屏'],
    'physics-spring-elasticity': ['物理铁架台', '弹簧', '钩码', '刻度尺', '测力计'],
    'physics-buoyancy': ['烧杯', '溶液', '金属片', '测力计'],
    'biology-microscope': ['显微镜', '载玻片'],
    'biology-photosynthesis-leaf': ['培养皿', '培养箱']
  };
  function resolveId(item, lib) {
    if (typeof item === 'string') item = {name: item};
    item = item || {};
    var id = item.id || SEMANTIC_IDS[item.name] || SEMANTIC_IDS[item.zhName] ||
      SEMANTIC_IDS[item.exportName];
    if (!id && item.name && lib && typeof lib.listApparatus === 'function') {
      var q = String(item.name).toLowerCase();
      var hit = lib.listApparatus().find(function (a) {
        return String(a.exportName || '').toLowerCase() === q ||
          String(a.zhName || '').toLowerCase().indexOf(q) >= 0 ||
          String(a.description || '').toLowerCase().indexOf(q) >= 0;
      });
      if (hit) id = hit.id;
    }
    return id ? Object.assign({}, item, {id: id}) : null;
  }
  function mountByNeed(target, spec) {
    spec = spec || {};
    var lib = global.__ZL_STANDALONE_LAB__;
    var raw = spec.assembly || spec.components || spec.needs || [];
    // 装配步骤使用 component 字段，运行时需要转换成组件 ID，同时保留
    // at/rotation/scale/props 等空间变换信息；没有位置的旧方案仍可按 ID 挂载。
    raw = raw.map(function (item) {
      if (typeof item === 'string') return {id: item};
      item = item || {};
      if (item.component && !item.id) return Object.assign({}, item, {id: item.component});
      return item;
    });
    var coordinateFrame = spec.coordinateFrame || {};
    var anchors = spec.anchors || {};
    var frameOrigin = Array.isArray(coordinateFrame.originAt) ? coordinateFrame.originAt : [0, 0, 0];
    raw = raw.map(function (item) {
      var base = Array.isArray(item.at) ? item.at : (item.anchor && Array.isArray(anchors[item.anchor]) ? anchors[item.anchor] : null);
      if (!base && item.id === 'lab-bench' && Array.isArray(anchors.bench)) base = anchors.bench;
      if (!base) return item;
      var offset = item.offset || item.mountOffset || [0, 0, 0];
      return Object.assign({}, item, {at: [
        Number(frameOrigin[0] || 0) + Number(base[0] || 0) + Number(offset[0] || 0),
        Number(frameOrigin[1] || 0) + Number(base[1] || 0) + Number(offset[1] || 0),
        Number(frameOrigin[2] || 0) + Number(base[2] || 0) + Number(offset[2] || 0)
      ], coordinateResolved: true});
    });
    // 兼容尚未声明锚点的旧课程方案：按器材语义推断一个实验台布局。
    // 显式 anchor/at 永远优先；推断布局只负责让旧方案先形成可读的装置，
    // 同时标记 inferredPlacement，便于后续逐个升级为教材级精确坐标。
    function inferAt(item, index) {
      var id = String(item.id || '');
      if (id === 'lab-bench' || id === 'physics-lab-bench' || id === 'chem-lab-bench') return [0, 0, 0];
      if (/tilted-ramp|inclined-board|ramp/.test(id)) return [0, 0, 0];
      if (/rail|track|optical-bench|metric-rail/.test(id)) return [0, 0.64, 0];
      if (/dynamics-cart|wheeled-cart/.test(id)) return [-1.25, 0.98, 0];
      if (/photogate/.test(id)) return [1.15, 1.1, 0];
      if (/stopwatch|timer/.test(id)) return [2.0, 0.95, -0.55];
      if (/microscope/.test(id)) return [0, 0.82, 0];
      if (/slide|specimen|prepared/.test(id)) return [0, 0.98, 0.42];
      if (/dropper|pipette|spatula|glass-rod/.test(id)) return [1.15, 0.78, 0.35];
      if (/test-tube-rack|reagent-bottle|beaker|vessel|flask|cylinder|calorimeter|evaporating/.test(id)) return [-1.05, 0.82, 0.25];
      if (/funnel|filter-paper|condenser/.test(id)) return [0.85, 0.85, 0.2];
      if (/alcohol-lamp|flame|heater/.test(id)) return [0, 0.55, -0.35];
      if (/thermometer|ph-meter|balance/.test(id)) return [1.55, 0.82, -0.35];
      if (/power|source|battery|cell|switch|rheostat|resistor|ammeter|voltmeter|bulb|motor|generator|electromagnet|magnet|compass/.test(id)) {
        var circuit = [[-1.65, 0.82, 0], [-0.75, 0.82, 0], [0.15, 0.82, 0], [1.05, 0.82, 0], [-0.75, 0.82, -0.75], [0.65, 0.82, -0.75], [1.65, 0.82, 0.65]];
        return circuit[index % circuit.length];
      }
      var col = index % 4, row = Math.floor(index / 4);
      return [-1.5 + col * 1.0, 0.78, 0.55 - row * 0.85];
    }
    var explicitOnly = spec.placementPolicy === 'explicit-anchors' || spec.noInferredPlacement === true;
    raw = raw.map(function (item) {
      if (Array.isArray(item.at)) return item;
      if (explicitOnly) {
        return Object.assign({}, item, {missingSpatialPlacement: true});
      }
      if (spec.id === 'physics-average-speed') return Object.assign({}, item, {missingSpatialPlacement: true});
      return Object.assign({}, item, {at: inferAt(item, raw.indexOf(item)), inferredPlacement: true});
    });
    if (raw.some(function (item) { return item.missingSpatialPlacement; })) {
      return Promise.reject(new Error('测平均速度装配方案缺少锚点或坐标，已禁止自动散放'));
    }
    if (raw.some(function (item) { return item.inferredPlacement; })) {
      var autoHost = typeof target === 'string' ? document.querySelector(target) : target;
      if (autoHost) autoHost.dataset.components3dInferredPlacement = 'true';
    }
    var strictComponents = spec.strictComponents === true;
    var requiredComponents = Array.isArray(spec.requiredComponents) ? spec.requiredComponents : [];
    var forbiddenComponents = Array.isArray(spec.forbiddenComponents) ? spec.forbiddenComponents : [];
    var resolvedComponents = raw.map(function (item) { return resolveId(item, lib); });
    var unresolved = resolvedComponents.map(function (item, index) { return item ? null : (raw[index] && (raw[index].id || raw[index].name || raw[index].component)); }).filter(Boolean);
    if (unresolved.length && strictComponents) {
      return Promise.reject(new Error('严格装配模式：无法解析器材 ' + unresolved.join(', ')));
    }
    var components = resolvedComponents.filter(Boolean);
    var actualIds = components.map(function (item) { return item.id; });
    var missingRequired = requiredComponents.filter(function (id) { return actualIds.indexOf(id) < 0; });
    var presentForbidden = forbiddenComponents.filter(function (id) { return actualIds.indexOf(id) >= 0; });
    if (strictComponents && missingRequired.length) {
      return Promise.reject(new Error('严格装配模式：缺少必需器材 ' + missingRequired.join(', ')));
    }
    if (strictComponents && presentForbidden.length) {
      return Promise.reject(new Error('严格装配模式：包含禁止器材 ' + presentForbidden.join(', ')));
    }
    if (!components.length) return Promise.reject(new Error('没有解析到可用的 3D 独立器材'));
    return mountAssembly(target, Object.assign({}, spec, {components: components, coordinateFrame: coordinateFrame, anchors: anchors, strictComponents: strictComponents}));
  }
  function mountForScene(target, sceneId, spec) {
    var lib = global.__ZL_STANDALONE_LAB__;
    // 统一装配模式：143 场景只作为器材、坐标和镜头参考，默认不再调用
    // gallery 的完整实验运行时。只有显式传 useReferenceRuntime:true
    // 才允许旧的完整场景入口继续使用。
    if (global.COMPONENTS3D_UNIFORM_MODE !== false && !(spec && spec.useReferenceRuntime === true)) {
      return mountByNeed(target, Object.assign({}, spec || {}, {
        id: (spec && spec.id) || sceneId,
        uniformAssemblyMode: true
      }));
    }
    // 完整实验目录中的场景已经包含器材的相对位置、相机和教学动画。
    // 优先调用它，避免把独立器材全部堆在原点；只有目录没有完整场景时，
    // 才回退到独立器材组装。
    if (lib && typeof lib.mountById === 'function' && lib.catalog &&
        Array.isArray(lib.catalog.experiments) &&
        lib.catalog.experiments.some(function (entry) { return entry && entry.sceneId === sceneId; })) {
      return mountAssembly(target, Object.assign({}, spec || {}, {experimentSceneId: sceneId, id: sceneId}));
    }
    var needs = (SCENE_PLANS[sceneId] || []).map(function (name) { return {name: name}; });
    // 课程实验装配预注册方案不是 gallery-standalone 的 143 个完整场景，
    // 但生成页会把已校验过的组件 ID 放在 spec.components 中。没有独立
    // scene.js/model.js 时，必须用这份组件清单走同一个组件组装运行时，
    // 不能因为 sceneId 不在 143 目录就直接得到空 needs 导致黑屏。
    if (!needs.length && spec && Array.isArray(spec.components)) {
      needs = spec.components.map(function (item) {
        return typeof item === 'string' ? {id: item} : item;
      });
    }
    // The teammate's gallery contains 143 complete experiments. Its runtime
    // exposes the same catalog and each experiment's sharedApparatus names;
    // use that as the fallback plan so every reference scene can be mounted,
    // not only the small built-in scene table above.
    if (!needs.length && lib && lib.catalog && Array.isArray(lib.catalog.experiments)) {
      var experiment = lib.catalog.experiments.find(function (entry) {
        return entry && entry.sceneId === sceneId;
      });
      if (experiment && Array.isArray(experiment.sharedApparatus)) {
        needs = experiment.sharedApparatus.map(function (name) {
          return {name: name, exportName: name};
        });
      }
    }
    return mountByNeed(target, Object.assign({}, spec || {}, {needs: needs, id: sceneId}));
  }
  global.COMPONENTS3D = {
    mountAssembly: mountAssembly,
    mountByNeed: mountByNeed,
    mountForScene: mountForScene,
    resolveId: function (item) { return resolveId(item, global.__ZL_STANDALONE_LAB__); },
    plans: SCENE_PLANS,
    semanticIds: SEMANTIC_IDS,
    // 统一控制器入口：控制器库在交付页中随后内联，调用时再解析，
    // 因此保持旧页面的 COMPONENTS3D API 兼容。
    createController: function (id, view, options) {
      if (!global.COMPONENT_CONTROLLERS || typeof global.COMPONENT_CONTROLLERS.create !== 'function') {
        throw new Error('组件控制器库未加载');
      }
      return global.COMPONENT_CONTROLLERS.create(id, view, options || {});
    },
    controllers: function (subject) {
      return global.COMPONENT_CONTROLLERS && typeof global.COMPONENT_CONTROLLERS.list === 'function'
        ? global.COMPONENT_CONTROLLERS.list(subject) : [];
    }
  };
})(window);
