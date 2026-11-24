/*
 * 可复用 Three.js 组件：铁与硫酸铜置换反应
 * API: FE_CUSO4_3D.mount(canvas, {progress, time, volume})
 * 组件只负责演示绘制；化学计量与页面读数仍由页面求解器负责。
 */
(function (global) {
  'use strict';
  var THREE = global.THREE;
  if (!THREE) return;

  var mounts = typeof WeakMap === 'function' ? new WeakMap() : new Map();

  function roundedShape(w, h, r) {
    var s = new THREE.Shape();
    s.moveTo(-w / 2 + r, -h / 2);
    s.lineTo(w / 2 - r, -h / 2);
    s.quadraticCurveTo(w / 2, -h / 2, w / 2, -h / 2 + r);
    s.lineTo(w / 2, h / 2 - r);
    s.quadraticCurveTo(w / 2, h / 2, w / 2 - r, h / 2);
    s.lineTo(-w / 2 + r, h / 2);
    s.quadraticCurveTo(-w / 2, h / 2, -w / 2, h / 2 - r);
    s.lineTo(-w / 2, -h / 2 + r);
    s.quadraticCurveTo(-w / 2, -h / 2, -w / 2 + r, -h / 2);
    return s;
  }

  function createBeaker(root) {
    var beaker = new THREE.Group();
    var body = new THREE.Mesh(
      new THREE.CylinderGeometry(1.55, 1.62, 3.05, 80, 1, true),
      new THREE.MeshPhysicalMaterial({ color: 0xc4e4f5, transparent: true, opacity: .2,
        roughness: .08, side: THREE.DoubleSide, depthWrite: false })
    );
    body.position.y = .55; body.renderOrder = 4; beaker.add(body);
    var rim = new THREE.Mesh(
      new THREE.TorusGeometry(1.55, .06, 10, 80),
      new THREE.MeshPhysicalMaterial({ color: 0x8ed4ef, transparent: true, opacity: .8,
        clearcoat: .5, depthWrite: false })
    );
    rim.rotation.x = Math.PI / 2; rim.position.y = 2.08; rim.renderOrder = 6; beaker.add(rim);
    var base = new THREE.Mesh(
      new THREE.TorusGeometry(1.6, .04, 8, 80),
      new THREE.MeshBasicMaterial({ color: 0x5da8ca, transparent: true, opacity: .7, depthWrite: false })
    );
    base.rotation.x = Math.PI / 2; base.position.y = -.98; base.renderOrder = 6; beaker.add(base);
    root.add(beaker);
    return beaker;
  }

  function createSolution(beaker) {
    var material = new THREE.MeshPhysicalMaterial({ color: 0x159bd0, transparent: true,
      opacity: .76, roughness: .2, clearcoat: .4, depthWrite: false });
    var liquid = new THREE.Mesh(new THREE.CylinderGeometry(1.46, 1.53, 1.75, 80), material);
    liquid.position.y = -.05; liquid.renderOrder = 2; beaker.add(liquid);
    var surface = new THREE.Mesh(new THREE.CylinderGeometry(1.46, 1.46, .025, 80),
      new THREE.MeshPhysicalMaterial({ color: 0x9ee9fb, transparent: true, opacity: .46,
        roughness: .1, clearcoat: .55, depthWrite: false }));
    surface.position.y = .82; surface.renderOrder = 3; beaker.add(surface);
    return { material: material, liquid: liquid, surface: surface };
  }

  function createIronPlate(beaker) {
    var group = new THREE.Group();
    group.position.set(.12, .37, .02); group.rotation.z = -.16; group.rotation.y = -.12;
    beaker.add(group);
    var plateGeometry = new THREE.ExtrudeGeometry(roundedShape(.72, 2.65, .12), {
      depth: .14, bevelEnabled: true, bevelSegments: 3, bevelSize: .05,
      bevelThickness: .04, curveSegments: 10
    });
    plateGeometry.center();
    group.add(new THREE.Mesh(plateGeometry, new THREE.MeshPhysicalMaterial({ color: 0x70808a,
      metalness: .8, roughness: .28, clearcoat: .3 })));
    group.add(new THREE.LineSegments(new THREE.EdgesGeometry(plateGeometry, 18),
      new THREE.LineBasicMaterial({ color: 0xd8e5ea, transparent: true, opacity: .72 })));
    var deposits = new THREE.Group(); deposits.position.z = .1; group.add(deposits);
    var copper = new THREE.MeshPhysicalMaterial({ color: 0xb86e37, metalness: .6,
      roughness: .3, clearcoat: .3 });
    var spots = [];
    for (var i = 0; i < 38; i++) {
      var spot = new THREE.Mesh(new THREE.SphereGeometry(.045 + (i % 3) * .015, 10, 7), copper);
      spot.position.set(-.25 + (i * 29 % 50) / 100, -1.12 + (i * 47 % 230) / 100,
        .08 + (i % 2) * .014);
      spot.scale.y = .6 + (i % 4) * .18; deposits.add(spot); spots.push(spot);
    }
    deposits.visible = false;
    return { deposits: deposits, spots: spots };
  }

  function mount(canvas, model) {
    model = model || {};
    var old = mounts.get(canvas);
    if (old) { old.update(model); return old; }
    var scene = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(32, 1, .1, 100);
    var renderer, fallbackCtx = null;
    try {
      renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true, alpha: true,
        // Keep the rendered buffer readable by automated browser review and
        // screenshots; transparent front buffers can otherwise look blank.
        preserveDrawingBuffer: true });
      renderer.setPixelRatio(Math.min(global.devicePixelRatio || 1, 2));
      renderer.setClearColor(0x0b1724, 1); renderer.outputEncoding = THREE.sRGBEncoding;
    } catch (error) {
      // Some browser review sandboxes do not expose WebGL. Keep the same
      // component API and draw a visible 2D fallback instead of leaving a
      // blank stage; normal browsers still use the Three.js scene above.
      fallbackCtx = canvas.getContext('2d');
      renderer = {
        setPixelRatio: function () {}, setClearColor: function () {}, outputEncoding: null,
        setSize: function (w, h) { canvas.width = Math.max(1, Math.round(w)); canvas.height = Math.max(1, Math.round(h)); },
        render: function () { drawFallback(); }, dispose: function () {}
      };
    }
    scene.add(new THREE.HemisphereLight(0xf5fbff, 0x8daabd, 1.25));
    var key = new THREE.DirectionalLight(0xffffff, 1.5); key.position.set(-4, 6, 5); scene.add(key);
    var root = new THREE.Group(); root.position.y = -.45; scene.add(root);
    var beaker = createBeaker(root), solution = createSolution(beaker), iron = createIronPlate(beaker);
    var state = { progress: 0, time: 0, volume: 75 };
    var dragging = false, lastX = 0, lastY = 0, yaw = .18, pitch = .06, distance = 7;

    function update(next) {
      next = next || {};
      if (Number.isFinite(+next.progress)) state.progress = Math.max(0, Math.min(1, +next.progress));
      if (Number.isFinite(+next.time)) state.time = Math.max(0, Math.min(60, +next.time));
      if (Number.isFinite(+next.volume)) state.volume = Math.max(35, Math.min(95, +next.volume));
      var p = state.progress;
      var c = new THREE.Color(0x159bd0).lerp(new THREE.Color(0x75c99a), p);
      solution.material.color.copy(c); solution.material.opacity = .72 + .08 * p;
      solution.surface.material.color.copy(c).lerp(new THREE.Color(0xe4fff0), .5);
      iron.deposits.visible = p > .015;
      for (var i = 0; i < iron.spots.length; i++) iron.spots[i].visible = i / iron.spots.length < p;
      global.__FE_CUSO4_3D_STATE__ = Object.assign({}, state);
      if (fallbackCtx) drawFallback();
      return state;
    }

    function drawFallback() {
      if (!fallbackCtx) return;
      var ctx = fallbackCtx, w = canvas.width || 800, h = canvas.height || 520;
      ctx.fillStyle = '#0b1724'; ctx.fillRect(0, 0, w, h);
      var sx = w / 800, sy = h / 520;
      ctx.save(); ctx.scale(sx, sy);
      var p = state.progress, cx = 400, top = 118, bottom = 432, left = 214, right = 586;
      ctx.fillStyle = 'rgba(83,124,151,.16)'; ctx.beginPath(); ctx.ellipse(cx, bottom + 18, 190, 22, 0, 0, Math.PI * 2); ctx.fill();
      var liquid = ctx.createLinearGradient(0, 220, 0, 430);
      liquid.addColorStop(0, p < .5 ? '#6dd9ef' : '#a4dfc0'); liquid.addColorStop(1, p < .5 ? '#168dbe' : '#61b88f');
      ctx.globalAlpha = .74; ctx.fillStyle = liquid; ctx.fillRect(left + 12, 220, right - left - 24, 210); ctx.globalAlpha = 1;
      ctx.fillStyle = p < .5 ? 'rgba(158,240,255,.62)' : 'rgba(218,255,237,.7)'; ctx.beginPath(); ctx.ellipse(cx, 220, 175, 20, 0, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = 'rgba(93,168,202,.78)'; ctx.lineWidth = 5; ctx.beginPath(); ctx.ellipse(cx, top, 186, 24, 0, 0, Math.PI * 2); ctx.stroke(); ctx.beginPath(); ctx.ellipse(cx, bottom, 190, 25, 0, 0, Math.PI * 2); ctx.stroke(); ctx.beginPath(); ctx.moveTo(left, top); ctx.lineTo(left + 8, bottom); ctx.moveTo(right, top); ctx.lineTo(right - 8, bottom); ctx.stroke();
      ctx.save(); ctx.translate(430, 285); ctx.rotate(-.16); ctx.fillStyle = '#75838b'; ctx.strokeStyle = '#e0ebef'; ctx.lineWidth = 4; ctx.fillRect(-31, -116, 62, 235); ctx.strokeRect(-31, -116, 62, 235); ctx.fillStyle = p > .02 ? '#b86e37' : 'transparent'; for (var i = 0; i < Math.floor(32 * p); i++) { var dx = -20 + (i * 17 % 40), dy = -95 + (i * 31 % 205); ctx.beginPath(); ctx.arc(dx, dy, 3 + (i % 3), 0, Math.PI * 2); ctx.fill(); } ctx.restore();
      ctx.fillStyle = '#2371b9'; ctx.font = '700 22px Microsoft YaHei'; ctx.textAlign = 'center'; ctx.fillText('烧杯 · 硫酸铜溶液 · 铁片', cx, 480);
      ctx.restore();
    }

    canvas.addEventListener('pointerdown', function (e) { dragging = true; lastX = e.clientX; lastY = e.clientY; canvas.setPointerCapture(e.pointerId); });
    canvas.addEventListener('pointermove', function (e) { if (!dragging) return; yaw += (e.clientX - lastX) * .007; pitch = Math.max(-.45, Math.min(.48, pitch + (e.clientY - lastY) * .005)); lastX = e.clientX; lastY = e.clientY; });
    canvas.addEventListener('pointerup', function () { dragging = false; });
    canvas.addEventListener('wheel', function (e) { e.preventDefault(); distance = Math.max(4.8, Math.min(10, distance + e.deltaY * .005)); }, { passive: false });
    function resize() { var r = canvas.getBoundingClientRect(); renderer.setSize(r.width, r.height, false); camera.aspect = r.width / Math.max(1, r.height); camera.updateProjectionMatrix(); }
    global.addEventListener('resize', resize); resize(); update(model);
    var alive = true;
    function loop() { if (!alive) return; global.requestAnimationFrame(loop); var target = new THREE.Vector3(0, .72, 0); camera.position.set(Math.sin(yaw) * distance, target.y + Math.sin(pitch) * distance * .72, Math.cos(yaw) * distance); camera.lookAt(target); renderer.render(scene, camera); }
    loop();
    var view = { id: 'fe-cuso4-3d.v1', scene: scene, root: root, update: update, resize: resize,
      destroy: function () { alive = false; renderer.dispose(); mounts.delete(canvas); } };
    mounts.set(canvas, view); global.__FE_CUSO4_3D_VIEW__ = view; return view;
  }
  global.FE_CUSO4_3D = { mount: mount, version: '1.0.0' };
}(window));
