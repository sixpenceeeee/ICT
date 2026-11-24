/**
 * extract_components.mjs
 *
 * 使用 Babel AST 从 D:\codeplus\ICT\3D\recovered\src\lab-workspace-Cy8SAFjC.js
 * 精确抽离：
 *   1. components/_shared/      共享 3D 运行时、环境灯光、材质、Viewport3D 与化学/生物配置构造器
 *   2. components/apparatus/    可独立复用的单个 3D 仪器/器材组件（弹簧测力计、电压/电流表、实验台、刻度尺、铁架台、烧杯、酒精灯、滑轮等）
 *   3. components/experiments/<subject>/<scene-id>/  全部 143 个独立实验组件（model.js + scene.js + index.js + manifest.json + README.md）
 *   4. components/catalog.json & components/index.js 统一注册与加载入口
 */
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import {
  APPARATUS_DEFINITIONS,
  CATEGORY_ZH,
  PINNED_APPARATUS_SYMBOLS,
  generateApparatusComponentCode,
} from "./apparatus_catalog.mjs";
import { buildStandaloneHtml } from "./build_standalone_html.mjs";

const require = createRequire("file:///D:/codeplus/ICT/package.json");
const eduRequire = createRequire("file:///D:/codeplus/ICT/code/eduforge/node_modules/.pnpm/node_modules/pkg.json");
const parser = require("@babel/parser");
const traverse = eduRequire("@babel/traverse").default;
const generate = eduRequire("@babel/generator").default;
const t = eduRequire("@babel/types");

const ROOT = "D:/codeplus/ICT/3D";
const SRC_FILE = path.join(ROOT, "recovered/src/lab-workspace-Cy8SAFjC.js");
const INDEX_SRC = path.join(ROOT, "public/assets/index-DbRby0u2.js");
const SB_SRC = path.join(ROOT, "public/assets/SceneBoundary-6Tko3Ds7.js");
const CSS_SRC = path.join(ROOT, "public/assets/lab-workspace-Bb9882oS.css");
const EXP_JSON = path.join(ROOT, "data/experiments.json");
const CATALOG_SRC_JSON = path.join(ROOT, "recovered/scenes-catalog.json");
const OUT_DIR = path.join(ROOT, "components");

const SUBJECT_ZH = {
  physics: "物理",
  chemistry: "化学",
  biology: "生物",
  geography: "地理",
};

const STAGE_ZH = {
  primary: "小学",
  junior: "初中",
  high: "高中",
  university: "大学",
};

function writeFileEnsure(filePath, content) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, content, "utf8");
}

function copyShimFiles() {
  // 自包含：vendor 与静态资源全部收进 components/_shared，产物不再回指 ../public
  const VENDOR_OUT = path.join(OUT_DIR, "_shared/vendor");
  const ASSET_OUT = path.join(OUT_DIR, "_shared/assets");
  fs.mkdirSync(VENDOR_OUT, { recursive: true });
  fs.mkdirSync(path.join(ASSET_OUT, "assets"), { recursive: true });
  fs.mkdirSync(path.join(ASSET_OUT, "geography"), { recursive: true });

  const vendorFiles = [
    "react-core-Dpr9Zc_A.js",
    "three-core-Bg346pBp.js",
    "heart-volume.worker-DbPF_SIE.js",
  ];
  for (const f of vendorFiles) {
    fs.copyFileSync(path.join(ROOT, "public/assets", f), path.join(VENDOR_OUT, f));
  }
  // 贴图保持 public 的相对路径（/geography/xxx.jpg），运行时按 _shared/assets/geography 解析
  for (const f of ["earth-day.jpg", "lroc-color.jpg", "lola-relief.jpg", "moon-nearside.jpg"]) {
    fs.copyFileSync(path.join(ROOT, "public/geography", f), path.join(ASSET_OUT, "geography", f));
  }
  // worker 的引用路径是 /assets/xxx.worker.js，按原路径镜像一份
  fs.copyFileSync(
    path.join(ROOT, "public/assets/heart-volume.worker-DbPF_SIE.js"),
    path.join(ASSET_OUT, "assets/heart-volume.worker-DbPF_SIE.js")
  );

  let idxCode = fs.readFileSync(INDEX_SRC, "utf8");
  idxCode = idxCode
    .replaceAll('"./react-core-Dpr9Zc_A.js"', '"./vendor/react-core-Dpr9Zc_A.js"')
    .replaceAll('"./three-core-Bg346pBp.js"', '"./vendor/three-core-Bg346pBp.js"')
    .replace(/import\(["']\.\/(?:HeroScene-Ct7PNwiT|AdminPage-za2FPkTV|LabPage-ByAYzpBP|PreviewScene-DV-9pM-S)\.js["']\)/g, "Promise.resolve({default:()=>null})");
  const mountRe = /([A-Za-z_$][\w$]*)\.createRoot\(document\.getElementById\("root"\)\)\.render\([^;]+\);/;
  if (!mountRe.test(idxCode)) {
    throw new Error("Could not match createRoot mount in index-DbRby0u2.js");
  }
  idxCode = idxCode.replace(
    mountRe,
    "const __zlReactDOM=$1;export const createRoot=__zlReactDOM.createRoot;"
  );
  writeFileEnsure(path.join(OUT_DIR, "_shared/vendor-index.js"), idxCode);

  let sbCode = fs.readFileSync(SB_SRC, "utf8");
  sbCode = sbCode
    .replaceAll('"./react-core-Dpr9Zc_A.js"', '"./vendor/react-core-Dpr9Zc_A.js"')
    .replaceAll('"./three-core-Bg346pBp.js"', '"./vendor/three-core-Bg346pBp.js"')
    .replaceAll('"./index-DbRby0u2.js"', '"./vendor-index.js"');
  writeFileEnsure(path.join(OUT_DIR, "_shared/vendor-scene-boundary.js"), sbCode);

  fs.copyFileSync(CSS_SRC, path.join(OUT_DIR, "_shared/lab-workspace.css"));

  // 手写器材共用的 Three.js 几何/材质套件（源在 scripts/templates/lab-kit.js）
  fs.copyFileSync(path.join(ROOT, "scripts/templates/lab-kit.js"), path.join(OUT_DIR, "_shared/lab-kit.js"));
  // 器材总览页（纯静态，运行时读 components/catalog.json 自行渲染）
  fs.copyFileSync(path.join(ROOT, "scripts/templates/gallery.html"), path.join(OUT_DIR, "gallery.html"));
  // 自带的零依赖静态服务：以 components/ 为根，直接跑总览页
  fs.copyFileSync(path.join(ROOT, "scripts/templates/serve_components.mjs"), path.join(OUT_DIR, "serve.mjs"));
  // 双击即用：Windows 批处理 / Unix shell 启动器
  fs.copyFileSync(path.join(ROOT, "scripts/templates/start.bat"), path.join(OUT_DIR, "start.bat"));
  fs.copyFileSync(path.join(ROOT, "scripts/templates/start.sh"), path.join(OUT_DIR, "start.sh"));
}

function extractPatternNames(p, out) {
  if (!p) return;
  if (p.type === "Identifier") out.push(p.name);
  else if (p.type === "ObjectPattern") {
    for (const prop of p.properties) {
      extractPatternNames(prop.type === "RestElement" ? prop.argument : prop.value, out);
    }
  } else if (p.type === "ArrayPattern") {
    for (const el of p.elements) extractPatternNames(el, out);
  } else if (p.type === "AssignmentPattern") {
    extractPatternNames(p.left, out);
  }
}

function getPropKey(prop) {
  return prop.key?.name ?? prop.key?.value;
}

async function main() {
  // 默认整目录重建；`ZL_COMPONENTS_CLEAN=0` 时原地覆盖（Windows 批量删除守卫/只读介质下用）。
  // 原地覆盖不会清理已下线器材的旧目录，删件时仍应走默认重建。
  const clean = process.env.ZL_COMPONENTS_CLEAN !== "0";
  if (clean && fs.existsSync(OUT_DIR)) {
    fs.rmSync(OUT_DIR, { recursive: true, force: true });
  }
  fs.mkdirSync(OUT_DIR, { recursive: true });

  copyShimFiles();

  const rawCode = fs.readFileSync(SRC_FILE, "utf8");
  const rawAst = parser.parse(rawCode, { sourceType: "module", plugins: ["jsx"] });

  // Rewrite asset strings & normalize multi-declarator VariableDeclarations
  traverse(rawAst, {
    StringLiteral(p) {
      if (
        (p.node.value.startsWith("/geography/") && p.node.value.endsWith(".jpg")) ||
        p.node.value === "/assets/heart-volume.worker-DbPF_SIE.js"
      ) {
        p.replaceWith(
          t.callExpression(t.identifier("__resolvePublicAsset"), [t.stringLiteral(p.node.value)])
        );
        p.skip();
      }
    },
  });

  const normalizedBody = [];
  for (const stmt of rawAst.program.body) {
    if (stmt.type === "VariableDeclaration" && stmt.declarations.length > 1) {
      for (const d of stmt.declarations) {
        const single = t.variableDeclaration(stmt.kind, [d]);
        single.loc = d.loc || stmt.loc;
        normalizedBody.push(single);
      }
    } else if (stmt.type === "ExportNamedDeclaration" || stmt.type === "ExportDefaultDeclaration") {
      // Drop final export statement; runtime.js builds its own exports
      continue;
    } else {
      normalizedBody.push(stmt);
    }
  }
  rawAst.program.body = normalizedBody;

  const normCode = generate(rawAst, { compact: false }).code;
  const ast = parser.parse(normCode, { sourceType: "module", plugins: ["jsx"] });
  const body = ast.program.body;

  const declMap = new Map();
  const stmtBindings = new Map();
  const importStmts = [];

  body.forEach((stmt, idx) => {
    const names = [];
    if (stmt.type === "ImportDeclaration") {
      importStmts.push(idx);
      for (const s of stmt.specifiers) names.push(s.local.name);
    } else if (stmt.type === "FunctionDeclaration" && stmt.id) {
      names.push(stmt.id.name);
    } else if (stmt.type === "VariableDeclaration") {
      for (const d of stmt.declarations) extractPatternNames(d.id, names);
    } else if (stmt.type === "ClassDeclaration" && stmt.id) {
      names.push(stmt.id.name);
    }
    stmtBindings.set(idx, names);
    for (const n of names) declMap.set(n, { stmt, stmtIdx: idx, loc: stmt.loc });
  });

  let programScope;
  const stmtPaths = [];
  traverse(ast, {
    Program(path) {
      programScope = path.scope;
      for (const sp of path.get("body")) stmtPaths.push(sp);
      path.skip();
    },
  });

  function isVarUse(p) {
    if (p.isReferencedIdentifier()) return true;
    if (p.parentPath?.isAssignmentExpression() && p.key === "left") return true;
    if (p.parentPath?.isUpdateExpression() && p.key === "argument") return true;
    return false;
  }

  const stmtDeps = new Map();
  for (let i = 0; i < stmtPaths.length; i++) {
    const deps = new Set();
    stmtPaths[i].traverse({
      Identifier(p) {
        if (!isVarUse(p)) return;
        const b = p.scope.getBinding(p.node.name);
        if (b && b.scope === programScope) {
          const info = declMap.get(p.node.name);
          if (info && info.stmtIdx !== i) deps.add(info.stmtIdx);
        }
      },
    });
    stmtDeps.set(i, deps);
  }

  function getInitPath(name) {
    const info = declMap.get(name);
    if (!info) return null;
    const sp = stmtPaths[info.stmtIdx];
    if (sp.isVariableDeclaration()) return sp.get("declarations")[0].get("init");
    return sp;
  }

  function collectDirectRefsFromPath(np) {
    const refs = new Set();
    if (!np) return refs;
    if (np.isIdentifier()) {
      const b = np.scope.getBinding(np.node.name);
      if (b && b.scope === programScope && declMap.has(np.node.name)) {
        refs.add(declMap.get(np.node.name).stmtIdx);
      }
      return refs;
    }
    np.traverse({
      Identifier(p) {
        if (!isVarUse(p)) return;
        const b = p.scope.getBinding(p.node.name);
        if (b && b.scope === programScope && declMap.has(p.node.name)) {
          refs.add(declMap.get(p.node.name).stmtIdx);
        }
      },
    });
    return refs;
  }

  function collectRefNamesInAst(node) {
    const names = new Set();
    const wrap = t.file(t.program([t.expressionStatement(t.isExpression(node) ? node : t.nullLiteral())]));
    // Simpler: traverse Program or parse AST string
    return names;
  }

  function indexObjectLiteral(objPath) {
    const map = new Map();
    if (!objPath || !objPath.isObjectExpression()) return map;
    for (const prop of objPath.get("properties")) {
      if (prop.isObjectProperty()) {
        map.set(getPropKey(prop.node), prop.get("value"));
      }
    }
    return map;
  }

  function indexSwitchCases(fnName) {
    const fnPath = stmtPaths[declMap.get(fnName).stmtIdx];
    const map = new Map();
    fnPath.traverse({
      SwitchStatement(sp) {
        let pending = [];
        for (const c of sp.get("cases")) {
          if (c.node.test && c.node.test.type === "StringLiteral") {
            pending.push(c.node.test.value);
          }
          if (c.node.consequent.length > 0) {
            let compName = null;
            c.traverse({
              Identifier(ip) {
                if (ip.node.name !== "t" && ip.node.name !== "jsx" && ip.node.name !== "e" && declMap.has(ip.node.name)) {
                  compName = ip.node.name;
                }
              },
            });
            for (const k of pending) map.set(k, compName);
            pending = [];
          }
        }
      },
    });
    return map;
  }

  const fMMap = indexObjectLiteral(getInitPath("fM"));
  const z2Map = indexObjectLiteral(getInitPath("z2"));
  const gMMap = indexObjectLiteral(getInitPath("gM"));
  const B8Map = indexObjectLiteral(getInitPath("B8"));
  const nbMap = indexObjectLiteral(getInitPath("nb"));
  const AMMap = indexSwitchCases("AM");
  const JMMap = indexSwitchCases("JM");

  // Count how many scenes reference each chem component in JM/AM
  const chemCompRefCount = new Map();
  for (const [, comp] of [...AMMap.entries(), ...JMMap.entries()]) {
    chemCompRefCount.set(comp, (chemCompRefCount.get(comp) || 0) + 1);
  }

  const arrayGroupNames = new Set(["Nb", "W8", "j6", "lb", "jM", "EM", "e7"]);
  const containerStmtIdxs = new Set([
    declMap.get("IS").stmtIdx,
    declMap.get("fM").stmtIdx,
    declMap.get("z2").stmtIdx,
    declMap.get("gM").stmtIdx,
    declMap.get("B8").stmtIdx,
    declMap.get("nb").stmtIdx,
    declMap.get("zb").stmtIdx,
    declMap.get("Tb").stmtIdx,
    declMap.get("AM").stmtIdx,
    declMap.get("JM").stmtIdx,
    declMap.get("IM").stmtIdx,
    declMap.get("QM").stmtIdx,
    declMap.get("cb").stmtIdx,
    declMap.get("H8").stmtIdx,
    declMap.get("g6").stmtIdx,
    declMap.get("ib").stmtIdx,
    declMap.get("sv").stmtIdx,
    declMap.get("FM").stmtIdx,
    declMap.get("KM").stmtIdx,
  ]);

  // Build normalized descriptor for every single one of 143 scenes
  // sceneModels: Map<id, { id, kind, buildModelNode(sceneId), sceneExprNode, sceneSeedStmtIdxs, modelSeedStmtIdxs }>
  const sceneDescriptors = new Map();

  // Helper: split ObjectExpression or CallExpression(callee, [ObjectExpression, ...restArgs]) or FactoryCall (ff/Cf)
  function splitSceneValuePath(valPath) {
    let objPath = valPath;
    let callCallee = null;
    let restArgNodes = [];
    let extraCallRefs = new Set();
    if (valPath.isCallExpression()) {
      if (valPath.get("arguments")[0]?.isObjectExpression()) {
        callCallee = valPath.node.callee;
        objPath = valPath.get("arguments")[0];
        const args = valPath.get("arguments");
        for (let i = 1; i < args.length; i++) {
          restArgNodes.push(args[i].node);
          for (const r of collectDirectRefsFromPath(args[i])) extraCallRefs.add(r);
        }
        for (const r of collectDirectRefsFromPath(valPath.get("callee"))) extraCallRefs.add(r);
      } else {
        // Factory call like ff(!1), ff(!0), Cf(!1), Cf(!0)
        const factoryRefs = collectDirectRefsFromPath(valPath);
        const clonedCall = t.cloneNode(valPath.node, true);
        return {
          isFactoryCall: true,
          buildModelDeclAst: () => [
            t.variableDeclaration("const", [
              t.variableDeclarator(
                t.objectPattern([
                  t.objectProperty(t.identifier("Scene"), t.identifier("_unusedScene")),
                  t.restElement(t.identifier("experimentConfig")),
                ]),
                t.cloneNode(clonedCall, true)
              ),
            ]),
            t.exportNamedDeclaration(null, [t.exportSpecifier(t.identifier("experimentConfig"), t.identifier("experimentConfig"))]),
          ],
          sceneVal: t.memberExpression(t.cloneNode(clonedCall, true), t.identifier("Scene")),
          sceneRefs: factoryRefs,
          modelRefs: factoryRefs,
        };
      }
    }
    if (!objPath.isObjectExpression()) {
      throw new Error("Unexpected scene entry AST type: " + valPath.node.type + " -> " + generate(valPath.node).code.slice(0, 140));
    }
    let sceneVal = null;
    let scenePropPath = null;
    const keptProps = [];
    const nonScenePaths = [];
    for (const pp of objPath.get("properties")) {
      if (pp.isObjectProperty() && getPropKey(pp.node) === "Scene") {
        scenePropPath = pp;
        sceneVal = pp.node.value;
      } else {
        keptProps.push(pp.node);
        nonScenePaths.push(pp);
      }
    }
    const buildConfigExpr = (extraProps = []) => {
      const obj = t.objectExpression([...keptProps, ...extraProps]);
      return callCallee ? t.callExpression(t.cloneNode(callCallee, true), [obj, ...restArgNodes.map((n) => t.cloneNode(n, true))]) : obj;
    };
    return { isFactoryCall: false, buildConfigExpr, sceneVal, scenePropPath, nonScenePaths, calleeRefs: extraCallRefs };
  }

  // 1. Plain object groups in IS + direct props
  const ISInit = getInitPath("IS");
  for (const prop of ISInit.get("properties")) {
    if (prop.isSpreadElement()) {
      const gName = prop.node.argument.name;
      containerStmtIdxs.add(declMap.get(gName).stmtIdx);
      if (!arrayGroupNames.has(gName)) {
        const gInit = getInitPath(gName);
        for (const p2 of gInit.get("properties")) {
          const id = getPropKey(p2.node);
          const sp = splitSceneValuePath(p2.get("value"));
          if (sp.isFactoryCall) {
            sceneDescriptors.set(id, {
              id,
              kind: "factory",
              sourceGroup: gName,
              sourceLine: p2.node.loc?.start?.line || 0,
              buildModelStmts: sp.buildModelDeclAst,
              sceneExprNode: sp.sceneVal,
              sceneRefs: sp.sceneRefs,
              modelRefs: sp.modelRefs,
            });
          } else {
            const sceneRefs = sp.scenePropPath ? collectDirectRefsFromPath(sp.scenePropPath.get("value")) : new Set();
            const modelRefs = new Set(sp.calleeRefs);
            for (const pp of sp.nonScenePaths) {
              for (const r of collectDirectRefsFromPath(pp)) modelRefs.add(r);
            }
            sceneDescriptors.set(id, {
              id,
              kind: "plain",
              sourceGroup: gName,
              sourceLine: p2.node.loc?.start?.line || 0,
              buildModelAst: () => t.exportNamedDeclaration(
                t.variableDeclaration("const", [t.variableDeclarator(t.identifier("experimentConfig"), sp.buildConfigExpr())])
              ),
              sceneExprNode: sp.sceneVal,
              sceneRefs,
              modelRefs,
            });
          }
        }
      }
    } else if (prop.isObjectProperty()) {
      const id = getPropKey(prop.node);
      const sp = splitSceneValuePath(prop.get("value"));
      const sceneRefs = sp.scenePropPath ? collectDirectRefsFromPath(sp.scenePropPath.get("value")) : new Set();
      const modelRefs = new Set(sp.calleeRefs);
      for (const pp of sp.nonScenePaths) {
        for (const r of collectDirectRefsFromPath(pp)) modelRefs.add(r);
      }
      sceneDescriptors.set(id, {
        id,
        kind: "direct",
        sourceGroup: "IS",
        sourceLine: prop.node.loc?.start?.line || 0,
        buildModelAst: () => t.exportNamedDeclaration(
          t.variableDeclaration("const", [t.variableDeclarator(t.identifier("experimentConfig"), sp.buildConfigExpr())])
        ),
        sceneExprNode: sp.sceneVal,
        sceneRefs,
        modelRefs,
      });
    }
  }

  // 2. H8, g6, ib
  for (const [arrName, extraMap, extraKey] of [
    ["H8", B8Map, "demonstration"],
    ["g6", null, null],
    ["ib", nbMap, "source"],
  ]) {
    const arrInit = getInitPath(arrName);
    for (const el of arrInit.get("elements")) {
      const id = el.get("properties").find((p) => getPropKey(p.node) === "id").node.value.value;
      const { buildConfigExpr, sceneVal, scenePropPath, nonScenePaths, calleeRefs } = splitSceneValuePath(el);
      const sceneRefs = scenePropPath ? collectDirectRefsFromPath(scenePropPath.get("value")) : new Set();
      const modelRefs = new Set(calleeRefs);
      for (const pp of nonScenePaths) {
        for (const r of collectDirectRefsFromPath(pp)) modelRefs.add(r);
      }
      const extraProps = [];
      if (extraMap && extraMap.has(id)) {
        const epPath = extraMap.get(id);
        for (const r of collectDirectRefsFromPath(epPath)) modelRefs.add(r);
        extraProps.push(t.objectProperty(t.identifier(extraKey), epPath.node));
      }
      sceneDescriptors.set(id, {
        id,
        kind: arrName,
        sourceGroup: arrName,
        sourceLine: el.node.loc?.start?.line || 0,
        buildModelAst: () => t.exportNamedDeclaration(
          t.variableDeclaration("const", [t.variableDeclarator(t.identifier("experimentConfig"), buildConfigExpr(extraProps))])
        ),
        sceneExprNode: sceneVal,
        sceneRefs,
        modelRefs,
      });
    }
  }

  // 3. cb + Tb (high-phys)
  const tbByIdPath = new Map();
  for (const el of getInitPath("Tb").get("elements")) {
    const id = el.get("properties").find((p) => getPropKey(p.node) === "id").node.value.value;
    tbByIdPath.set(id, el);
  }
  for (const el of getInitPath("cb").get("elements")) {
    const id = el.get("properties").find((p) => getPropKey(p.node) === "id").node.value.value;
    const srcPath = el.get("properties").find((p) => getPropKey(p.node) === "source").get("value");
    const tbEl = tbByIdPath.get(id);
    const { buildConfigExpr, sceneVal, scenePropPath, nonScenePaths, calleeRefs } = splitSceneValuePath(tbEl);
    const sceneRefs = scenePropPath ? collectDirectRefsFromPath(scenePropPath.get("value")) : new Set();
    const modelRefs = new Set(calleeRefs);
    for (const r of collectDirectRefsFromPath(srcPath)) modelRefs.add(r);
    for (const pp of nonScenePaths) {
      for (const r of collectDirectRefsFromPath(pp)) modelRefs.add(r);
    }
    const extraTbProps = [t.objectProperty(t.identifier("source"), srcPath.node)];
    sceneDescriptors.set(id, {
      id,
      kind: "high-phys",
      sourceGroup: "Tb",
      sourceLine: tbEl.node.loc?.start?.line || 0,
      buildModelAst: () => t.exportNamedDeclaration(
        t.variableDeclaration("const", [t.variableDeclarator(t.identifier("experimentConfig"), buildConfigExpr(extraTbProps))])
      ),
      sceneExprNode: sceneVal,
      sceneRefs,
      modelRefs,
    });
  }

  // 4. sv (20 biology models) -> uses __createBioSpecimenConfig from _shared/runtime.js
  for (const el of getInitPath("sv").get("elements")) {
    const id = el.get("properties").find((p) => getPropKey(p.node) === "id").node.value.value;
    const fMValPath = fMMap.get(id);
    const sceneRefs = collectDirectRefsFromPath(fMValPath);
    const modelRefs = collectDirectRefsFromPath(el);
    const z2Path = z2Map.get(id);
    const gMPath = gMMap.get(id);
    if (z2Path) for (const r of collectDirectRefsFromPath(z2Path)) modelRefs.add(r);
    if (gMPath) for (const r of collectDirectRefsFromPath(gMPath)) modelRefs.add(r);

    // Note: jM builder uses xM, pM, kp, Ap, Fp, Ip, Ep, oa, Pl -> those stay in __createBioSpecimenConfig in runtime.js!
    sceneDescriptors.set(id, {
      id,
      kind: "bio-sv",
      sourceGroup: "sv",
      sourceLine: el.node.loc?.start?.line || 0,
      buildModelAst: () => t.exportNamedDeclaration(
        t.variableDeclaration("const", [
          t.variableDeclarator(
            t.identifier("experimentConfig"),
            t.callExpression(t.identifier("__createBioSpecimenConfig"), [
              el.node,
              z2Path ? z2Path.node : t.nullLiteral(),
              gMPath ? gMPath.node : t.nullLiteral(),
            ])
          ),
        ])
      ),
      sceneExprNode: fMValPath.node,
      sceneRefs,
      modelRefs,
      usesRuntimeHelpers: ["__createBioSpecimenConfig"],
    });
  }

  // 5. FM (5 chem v1) & KM (20 chem v2) -> uses __createChemConfigV1 / __createChemConfigV2
  for (const [arrName, switchMap, builderFn] of [
    ["FM", AMMap, "__createChemConfigV1"],
    ["KM", JMMap, "__createChemConfigV2"],
  ]) {
    for (const el of getInitPath(arrName).get("elements")) {
      const id = el.get("properties").find((p) => getPropKey(p.node) === "id").node.value.value;
      const compName = switchMap.get(id);
      const compInfo = declMap.get(compName);
      const sceneRefs = new Set([compInfo.stmtIdx]);
      const modelRefs = collectDirectRefsFromPath(el);
      // Wrapper arrow function passes { ...props, kind: id } to the extracted chem scene component
      const sceneExpr = t.arrowFunctionExpression(
        [t.identifier("props")],
        t.callExpression(t.memberExpression(t.identifier("j"), t.identifier("createElement")), [
          t.identifier(compName),
          t.objectExpression([
            t.spreadElement(t.identifier("props")),
            t.objectProperty(t.identifier("kind"), t.stringLiteral(id)),
          ]),
        ])
      );
      sceneDescriptors.set(id, {
        id,
        kind: arrName,
        sourceGroup: arrName,
        sourceLine: el.node.loc?.start?.line || 0,
        buildModelAst: () => t.exportNamedDeclaration(
          t.variableDeclaration("const", [
            t.variableDeclarator(
              t.identifier("experimentConfig"),
              t.callExpression(t.identifier(builderFn), [el.node])
            ),
          ])
        ),
        sceneExprNode: sceneExpr,
        sceneRefs,
        modelRefs,
        usesRuntimeHelpers: [builderFn, "j"],
      });
    }
  }

  console.log("Total sceneDescriptors built:", sceneDescriptors.size);
  if (sceneDescriptors.size !== 143) {
    throw new Error(`Expected 143 scenes, got ${sceneDescriptors.size}`);
  }

  // Index non-declaration initialization / side-effect statements (e.g. Nr.OUTPUT = ..., Ns.wrapS = ..., lookup loops)
  const DECL_TYPES = new Set(["ImportDeclaration", "FunctionDeclaration", "VariableDeclaration", "ClassDeclaration"]);
  const sideEffectStmtsForDecl = new Map();
  for (let i = 0; i < body.length; i++) {
    if (DECL_TYPES.has(body[i].type)) continue;
    for (const depIdx of stmtDeps.get(i) || []) {
      if (!sideEffectStmtsForDecl.has(depIdx)) sideEffectStmtsForDecl.set(depIdx, new Set());
      sideEffectStmtsForDecl.get(depIdx).add(i);
    }
  }

  // Compute transitive closures per scene & reference counts per statement
  const stmtUsers = new Map(); // stmtIdx -> Set<sceneId>
  const sceneModelTransitive = new Map();
  const sceneSceneTransitive = new Map();

  function expandClosure(seedSet) {
    const visited = new Set();
    const q = [...seedSet];
    while (q.length) {
      const cur = q.shift();
      if (visited.has(cur) || containerStmtIdxs.has(cur)) continue;
      visited.add(cur);
      for (const nxt of stmtDeps.get(cur) || []) {
        if (!visited.has(nxt) && !containerStmtIdxs.has(nxt)) q.push(nxt);
      }
      for (const seIdx of sideEffectStmtsForDecl.get(cur) || []) {
        if (!visited.has(seIdx) && !containerStmtIdxs.has(seIdx)) q.push(seIdx);
      }
    }
    return visited;
  }

  for (const [id, desc] of sceneDescriptors.entries()) {
    const mVis = expandClosure(desc.modelRefs);
    const sVis = expandClosure(desc.sceneRefs);
    sceneModelTransitive.set(id, mVis);
    sceneSceneTransitive.set(id, sVis);
    const combined = new Set([...mVis, ...sVis]);
    for (const sIdx of combined) {
      if (!stmtUsers.has(sIdx)) stmtUsers.set(sIdx, new Set());
      stmtUsers.get(sIdx).add(id);
    }
  }

  // Also ensure Viewport3D (FS) and lab-workspace external runtime helpers + jM/IM/QM deps are pinned in _shared/runtime.js!
  const pinnedNames = [
    "FS", "PS", "Fx", "Xw", "Nf", "G5", "AS", "$5", "U5", "Th", "H5", "kS",
    "xM", "pM", "kp", "Ap", "Fp", "Ip", "Ep", "oa", "Pl",
    "r0", "Wn", "Qa", "vr", "Tr", "ms", "lt", "U2",
    "j", "t",
    // Also pin all APPARATUS internals & composite primitives so apparatus/ always resolves cleanly!
    ...PINNED_APPARATUS_SYMBOLS,
  ];
  const sharedStmtSet = new Set();
  for (const n of pinnedNames) {
    const info = declMap.get(n);
    if (!info) throw new Error("Pinned symbol not found: " + n);
    for (const sIdx of expandClosure(new Set([info.stmtIdx]))) {
      sharedStmtSet.add(sIdx);
    }
  }
  for (const [sIdx, users] of stmtUsers.entries()) {
    if (users.size >= 2 || body[sIdx].type === "ImportDeclaration") {
      sharedStmtSet.add(sIdx);
    }
  }
  // Close sharedStmtSet under stmtDeps and sideEffectStmtsForDecl to guarantee zero refs from shared -> exclusive
  const sharedQueue = [...sharedStmtSet];
  while (sharedQueue.length) {
    const cur = sharedQueue.shift();
    for (const nxt of stmtDeps.get(cur) || []) {
      if (!sharedStmtSet.has(nxt) && !containerStmtIdxs.has(nxt)) {
        sharedStmtSet.add(nxt);
        sharedQueue.push(nxt);
      }
    }
    for (const seIdx of sideEffectStmtsForDecl.get(cur) || []) {
      if (!sharedStmtSet.has(seIdx) && !containerStmtIdxs.has(seIdx)) {
        sharedStmtSet.add(seIdx);
        sharedQueue.push(seIdx);
      }
    }
  }

  // Build _shared/runtime.js!
  const sharedExportNames = new Set();
  const runtimeAstBody = [];

  for (let i = 0; i < body.length; i++) {
    if (!sharedStmtSet.has(i)) continue;
    const stmt = body[i];
    if (stmt.type === "ImportDeclaration") {
      const cloned = t.cloneNode(stmt, true);
      if (cloned.source.value === "./index-DbRby0u2.js") cloned.source.value = "./vendor-index.js";
      else if (cloned.source.value === "./SceneBoundary-6Tko3Ds7.js") cloned.source.value = "./vendor-scene-boundary.js";
      else if (cloned.source.value === "./react-core-Dpr9Zc_A.js") cloned.source.value = "./vendor/react-core-Dpr9Zc_A.js";
      else if (cloned.source.value === "./three-core-Bg346pBp.js") cloned.source.value = "./vendor/three-core-Bg346pBp.js";
      runtimeAstBody.push(cloned);
    } else {
      runtimeAstBody.push(t.cloneNode(stmt, true));
    }
    for (const name of stmtBindings.get(i)) {
      sharedExportNames.add(name);
    }
  }

  // Add resolvePublicAsset, CSS injector, bio/chem config builders, and mountExperiment to _shared/runtime.js
  const runtimeExtras = `
import { createRoot as __zlCreateRoot } from "./vendor-index.js";

export function __resolvePublicAsset(relPath) {
  // 自包含：组件包内的静态资源统一放在 _shared/assets/，不再回指仓库的 public/
  const clean = String(relPath || "").replace(/^\\/+/, "");
  return new URL("./assets/" + clean, import.meta.url).href;
}

export function ensureWorkspaceStyles() {
  if (typeof document === "undefined") return;
  if (document.getElementById("zl-components-workspace-css")) return;
  const link = document.createElement("link");
  link.id = "zl-components-workspace-css";
  link.rel = "stylesheet";
  link.href = new URL("./lab-workspace.css", import.meta.url).href;
  document.head.appendChild(link);
}

export function __createBioSpecimenConfig(e, z2Override, gMOverride) {
  const s = e.id;
  const r = xM.has(s);
  const o = s === "bio-red-cell" ? "tonicity" : "stage";
  const a = r
    ? [oa(o, s === "bio-red-cell" ? "外液相对张力" : "分步观察", e.parts.map((u) => u[0]))]
    : [oa("part", "观察要点", ["整体观察", ...e.parts.map((u) => u[0])])];
  const n = r ? { [o]: 0 } : { part: 0 };
  if (!r && s !== "bio-membrane") {
    a.push(Pl("spread", "观察展开量", 0, 100, 5, "%"));
    n.spread = ["bio-flower", "bio-seed", "bio-plant-cell", "bio-animal-cell"].includes(s) ? 50 : 0;
  }
  if (s === "bio-seed") { a.push(oa("kind", "种子类型", ["菜豆 · 双子叶", "玉米 · 单子叶"])); n.kind = 0; }
  if (s === "bio-joint") { a.push(Pl("angle", "膝关节屈曲角", 0, 60, 5, "°（示意）")); n.angle = 0; }
  if (s === "bio-membrane") { a.push(Pl("position", "膜蛋白侧向位置", -80, 80, 10, "%示意行程")); n.position = 0; }
  if (s === "bio-protein") { a.push(oa("codon", "翻译读码位置", ["AUG · Met", "GCU · Ala", "UUU · Phe", "UAA · 终止", "释放肽链"])); n.codon = 0; }
  if (s === "bio-plasmolysis") { a.push(oa("alive", "细胞状态", ["已失活", "仍存活 · 处理可逆"])); n.alive = 1; }
  if (s === "bio-pigments") { a.push(oa("submerged", "起始线与液面", ["起始线高于液面", "起始线被液面淹没"])); n.submerged = 0; }
  if (s === "bio-pcr") { a.push(Pl("cycles", "已完成循环数（理论）", 0, 15, 1, "次"), oa("primers", "引物条件", ["缺少引物", "两种适配引物齐全"])); n.cycles = 3; n.primers = 1; }
  if (s === "bio-red-cell") { a.push(oa("exposure", "低渗处理观察点", ["吸水膨胀阶段", "足够低渗 / 时间导致溶血"])); n.exposure = 0; }

  const i = (u) => {
    const h = r ? u[o] : u.part - 1;
    const m = e.parts[h];
    let f = m?.[0] ?? e.name;
    const x = m ? [m[1]] : e.parts.map((p) => p[1]);
    if (s === "bio-mitosis" || s === "bio-meiosis") {
      const p = kp(s === "bio-meiosis", u.stage);
      x.push(\`当前\${p.cells}个细胞；每个\${p.chromosomes}条染色体 / \${p.dna}个DNA分子\`, p.chromatids ? \`每个细胞\${p.chromatids}条姐妹染色单体\` : "姐妹已分离，不再称姐妹染色单体");
    }
    if (s === "bio-seed") x.push(u.kind ? "玉米：1片子叶（盾片），营养主要在胚乳" : "菜豆：2片子叶，营养主要在子叶");
    if (s === "bio-plasmolysis") f = Ap(u.stage, u.alive).value;
    if (s === "bio-red-cell") {
      const p = Fp(u.tonicity, u.exposure);
      f = ({ disc: "双面凹圆盘", crenated: "皱缩", swollen: "膨胀", lysed: "溶血" }[p.shape]) ?? p.shape;
      x.push(p.direction);
    }
    if (s === "bio-pcr") {
      f = Ip(u.cycles, u.primers).value;
      x.push(\`单循环观察：\${["95°C变性", "55°C退火", "72°C延伸"][u.stage]}\`, "总双链数不等于所有产物均为精确目标长度");
    }
    if (s === "bio-pigments" && u.stage === 2 && u.submerged) {
      f = "起始线浸入层析液：不能据此判定有效分离";
      x.push("色素可能溶入缸底液体；调整液面后重新建立实验。");
    }
    if (s === "bio-protein" && u.stage === 2) {
      f = u.codon < 3 ? \`读取\${["AUG", "GCU", "UUU"][u.codon]} → \${Ep[u.codon]}\` : u.codon === 3 ? "UAA：终止，不添加氨基酸" : "释放 Met–Ala–Phe";
      x.push("mRNA方向5′→3′；终止密码子不对应tRNA携带的氨基酸");
    }
    return { title: r ? "当前观察状态" : "结构与功能", value: f, details: x };
  };

  const l = r
    ? e.parts.map((u, h) => ({ label: u[0], values: { [o]: h } }))
    : [
        { label: "整体观察", values: { part: 0, ...("spread" in n ? { spread: 0 } : {}) } },
        { label: s === "bio-membrane" ? "侧向移位" : "展开观察", values: s === "bio-membrane" ? { part: 0, position: 60 } : { part: 0, spread: 75 } },
      ];
  if (s === "bio-joint") l.push({ label: "屈曲45°", values: { part: 0, angle: 45, spread: 0 } });
  if (s === "bio-seed") l.push({ label: "玉米颖果", values: { kind: 1, part: 0, spread: 60 } });

  const c = (u) => {
    const h = i(u);
    return [...a.map((m) => m.options?.find((f) => f.value === u[m.key])?.label ?? String(u[m.key])), h.value, h.details.join("；")];
  };
  const d = r
    ? ["先观察默认状态，读清实验对象与给定条件", "点击场景中的推进按钮或右侧分步选项，逐步比较状态", "调整对照条件；返回相同步骤，检查画面与观察结论是否一致", "记录当前观察并导出CSV；步骤索引与过渡动画不代表真实过程耗时"]
    : ["先整体观察剖面，辨认对象的方向与组织关系", "点选实体或右侧观察要点，阅读对应结构与功能", "调整展开量或本实验的类型 / 活动参数，旋转模型观察内部", "恢复完整状态，记录不同观察条件并导出CSV"];

  return {
    id: s,
    environment: "biological",
    guideInitiallyExpanded: false,
    defaults: n,
    fields: a,
    camera: z2Override?.camera ?? (s === "bio-flower" ? [3.4, 4.9, 7.3] : s === "bio-root-tip" ? [5, 5.7, 11.5] : s === "bio-membrane" ? [5, 5.7, 11] : [2.8, 4.1, 10.2]),
    target: z2Override?.target ?? [0.3, s === "bio-root-tip" ? 2.8 : 2.45, 0],
    model: e.name + " · " + (r ? "分步条件观察" : "原创结构剖面"),
    goal: r ? "操控给定阶段与对照条件，比较" + e.parts.map((u) => u[0]).join("、") : "从整体到局部观察" + e.name + "，对照结构位置与功能",
    steps: d,
    principle: e.principle,
    limitation: pM + (gMOverride ?? ""),
    source: e.source,
    presets: l,
    result: i,
    headers: [...a.map((u) => u.label + (u.unit ? "/" + u.unit : "")), "当前观察", "条件与说明"],
    record: c,
  };
}

export function __createChemConfigV1(e) {
  const s = Object.fromEntries(e.controls.map((a) => [a.key, a.initial]));
  const r = (a, n = 10) => {
    const i = e.trial(a, n);
    return { title: e.model, value: i.value, details: i.details };
  };
  const o = (a, n = 10) => {
    const i = e.trial(a, n);
    return [...e.controls.map((l) => l.options?.find((c) => c.value === a[l.key])?.label ?? String(a[l.key])), (i.progress * 100).toFixed(0), ...e.extra(a, n), i.value, i.details.join("；")];
  };
  return {
    id: e.id,
    defaults: s,
    fields: e.controls.map(({ initial: a, ...n }) => n),
    camera: e.id.includes("distillation") ? [3.7, 4.8, 14] : [4.2, 4.5, 11.9],
    target: e.id.includes("distillation") ? [-0.8, 2.1, 0] : [0, 2.1, 0],
    guideInitiallyExpanded: false,
    model: e.model,
    goal: e.goal,
    steps: e.steps,
    principle: e.principle,
    limitation: e.limitation,
    source: e.source,
    presets: e.presets,
    result: (a) => r(a),
    record: (a) => o(a),
    headers: [...e.controls.map((a) => a.label + (a.unit ? "/" + a.unit : "")), "演示进度/%", ...e.extraHeaders, "观察", "模型说明"],
    simulation: {
      duration: () => 10,
      label: "开始演示",
      clockLabel: "演示时钟",
      runningLabel: "演示中",
      endLabel: "演示完成",
      recordPendingLabel: "演示完成后记录",
      result: r,
      record: o,
    },
  };
}

export function __createChemConfigV2(e) {
  const s = Object.fromEntries(e.controls.map((a) => [a.key, a.initial]));
  const r = (a, n = 10) => {
    const i = e.trial(a, n);
    return { title: e.title, value: i.value, details: i.details };
  };
  const o = (a, n = 10) => {
    const i = e.trial(a, n);
    return [
      ...e.controls.map((l) => l.options?.find((c) => c.value === a[l.key])?.label ?? String(a[l.key])),
      ...(e.static ? [] : [(i.progress * 100).toFixed(0)]),
      ...(e.metrics ?? []).map(([l, , c]) => Number(i[l]).toFixed(c)),
      i.value,
      i.details.join("；"),
    ];
  };
  return {
    id: e.id,
    defaults: s,
    fields: e.controls.map(({ initial: a, ...n }) => n),
    camera: [4.4, 4.7, 12.8],
    target: [0, 2.15, 0],
    guideInitiallyExpanded: false,
    model: e.title,
    goal: e.goal,
    steps: e.steps,
    principle: e.principle,
    limitation: e.limitation,
    source: e.source,
    presets: e.presets,
    result: (a) => r(a),
    record: (a) => o(a),
    headers: [...e.controls.map((a) => a.label + (a.unit ? "/" + a.unit : "")), ...(e.static ? [] : ["演示进度/%"]), ...(e.metrics ?? []).map(([, a]) => a), "观察", "模型说明"],
    ...(e.static
      ? {}
      : {
          simulation: {
            duration: () => 10,
            label: "开始演示",
            clockLabel: "演示时钟",
            runningLabel: "演示中",
            endLabel: "演示完成",
            recordPendingLabel: "演示完成后记录",
            result: r,
            record: o,
          },
        }),
  };
}

export function mountExperiment(experiment, target, options = {}) {
  const container = typeof target === "string" ? document.querySelector(target) : target;
  if (!container) throw new Error("mountExperiment: target container not found");
  ensureWorkspaceStyles();
  const root = __zlCreateRoot(container);
  let params = { ...(experiment.defaults || {}), ...(options.initialParams || {}) };
  let guides = options.showGuides ?? (experiment.guideInitiallyExpanded ?? true);
  let running = Boolean(options.running);
  let cameraKey = 0;
  const duration = experiment.simulation ? experiment.simulation.duration(params) : 0;
  const timeRef = { current: typeof options.time === "number" ? options.time : 0 };

  function renderView() {
    root.render(
      j.createElement(
        j.Suspense,
        { fallback: null },
        j.createElement(FS, {
          module: experiment,
          p: params,
          time: timeRef,
          running,
          duration,
          cameraKey,
          guides,
          change: (k, v) => {
            params = { ...params, [k]: v };
            renderView();
            options.onChange?.(params, k, v);
          },
          release: () => options.onRelease?.(params),
          onTime: (tm) => options.onTime?.(tm),
          onComplete: () => {
            running = false;
            renderView();
            options.onComplete?.(params);
          },
        })
      )
    );
  }
  renderView();
  return {
    sceneId: experiment.id,
    experiment,
    getParams: () => ({ ...params }),
    setParams: (patch) => {
      params = { ...params, ...patch };
      renderView();
    },
    reset: () => {
      params = { ...(experiment.defaults || {}) };
      timeRef.current = 0;
      running = false;
      cameraKey++;
      renderView();
    },
    resetCamera: () => {
      cameraKey++;
      renderView();
    },
    setGuides: (next) => {
      guides = Boolean(next);
      renderView();
    },
    setRunning: (next) => {
      running = Boolean(next);
      renderView();
    },
    evaluate: () => {
      if (experiment.simulation?.result) return experiment.simulation.result(params, timeRef.current);
      return experiment.result ? experiment.result(params, timeRef.current) : null;
    },
    record: () => {
      if (experiment.simulation?.record) return experiment.simulation.record(params, timeRef.current);
      return experiment.record ? experiment.record(params, timeRef.current) : null;
    },
    unmount: () => root.unmount(),
  };
}

export function mountApparatus(Component, spec, target, options = {}) {
  const container = typeof target === "string" ? document.querySelector(target) : target;
  if (!container) throw new Error("mountApparatus: target container not found");
  ensureWorkspaceStyles();
  const root = __zlCreateRoot(container);
  let props = { ...(spec?.defaults || {}), ...(options.props || options.initialProps || {}) };
  let showBench = options.showBench ?? (spec?.showBench ?? true);
  let cameraKey = 0;
  const timeRef = { current: typeof options.time === "number" ? options.time : 0 };

  function StableApparatusScene({ p: curProps, time, change }) {
    const { __showBench, ...clean } = curProps;
    if (spec?.needsTime && clean.time === undefined) clean.time = time;
    if (spec?.interactiveToggle && !clean.onClick) {
      const toggleKey = spec.interactiveToggle;
      clean.onClick = () => change(toggleKey, clean[toggleKey] ? 0 : 1);
    }
    const content = j.createElement(Component, clean);
    if (__showBench) {
      return j.createElement(
        "group",
        { position: [0, 0.75, 0] },
        j.createElement(Me, { width: spec?.benchSize?.[0] ?? 4.6, depth: spec?.benchSize?.[1] ?? 2.6 }),
        content
      );
    }
    return content;
  }

  const stableModule = {
    id: "apparatus-" + (spec?.id || "custom"),
    environment: spec?.environment || "default",
    Scene: StableApparatusScene,
    camera: options.camera || spec?.camera || [2.2, 2.3, 4.0],
    target: options.target || spec?.target || [0, 1.05, 0],
    defaults: props,
  };

  function renderView() {
    root.render(
      j.createElement(
        j.Suspense,
        { fallback: null },
        j.createElement(FS, {
          module: stableModule,
          p: { ...props, __showBench: showBench },
          time: timeRef,
          running: true,
          duration: 1e7,
          cameraKey,
          guides: options.showGuides ?? true,
          change: (k, v) => {
            props = { ...props, [k]: v };
            renderView();
            options.onChange?.(props, k, v);
          },
          release: () => options.onRelease?.(props),
          onTime: (tm) => options.onTime?.(tm),
          onComplete: () => {},
        })
      )
    );
  }
  renderView();
  return {
    apparatusId: spec?.id || "",
    manifest: spec,
    getProps: () => ({ ...props }),
    setProps: (patch) => {
      props = { ...props, ...patch };
      renderView();
    },
    setBench: (next) => {
      showBench = Boolean(next);
      renderView();
    },
    reset: () => {
      props = { ...(spec?.defaults || {}) };
      timeRef.current = 0;
      cameraKey++;
      renderView();
    },
    resetCamera: () => {
      cameraKey++;
      renderView();
    },
    unmount: () => root.unmount(),
  };
}

export function Viewport3D(props) {
  return j.createElement(j.Suspense, { fallback: null }, j.createElement(FS, props));
}

export { j as React, t as jsxRuntime, __zlCreateRoot as createRoot };
`;

  const runtimeExportsLine = `export { ${[...sharedExportNames].sort().join(", ")} };\n`;
  const runtimeCode =
    "// Auto-generated shared 3D runtime & R3F primitives extracted from lab-workspace-Cy8SAFjC.js\n" +
    generate(t.program(runtimeAstBody), { compact: false }).code +
    "\n\n" +
    runtimeExportsLine +
    "\n" +
    runtimeExtras;

  // 运行时补丁：原站 OrbitControls 把桌面端最近距离钉在 4 m，导致小器材（试管、镜片、
  // 表头）既看不清也缩放不进去。这里放宽到 1.2 m——只改「能靠多近」，不改默认机位，
  // 对 143 个实验场景是纯增量能力。补丁必须命中，否则重新生成会静默失效。
  const runtimePatched = runtimeCode.replace(/minDistance:\s*(\w+)\s*\?\s*2\.9\s*:\s*4/, "minDistance: $1 ? 2.9 : 1.2");
  if (runtimePatched === runtimeCode) {
    throw new Error("runtime patch missed: OrbitControls minDistance(2.9/4) pattern not found");
  }

  writeFileEnsure(path.join(OUT_DIR, "_shared/runtime.js"), runtimePatched);
  console.log(`Generated _shared/runtime.js (${(runtimePatched.length / 1024).toFixed(1)} KB, ${sharedExportNames.size} shared exports, minDistance patched to 1.2)`);

  // Helper: collect all ReferencedIdentifiers to programScope inside an array of AST statements
  function collectNeededSharedImports(stmts, localBindingSet) {
    const wrapProg = t.file(t.program(stmts.map((s) => t.cloneNode(s, true))));
    const codeStr = generate(wrapProg, { compact: false }).code;
    const subAst = parser.parse(codeStr, { sourceType: "module", plugins: ["jsx"] });
    const needed = new Set();
    let subScope;
    traverse(subAst, {
      Program(p) {
        subScope = p.scope;
      },
      Identifier(p) {
        if (!isVarUse(p)) return;
        const name = p.node.name;
        const b = p.scope.getBinding(name);
        if (!b && !localBindingSet.has(name) && (sharedExportNames.has(name) || name === "__resolvePublicAsset" || name === "__createBioSpecimenConfig" || name === "__createChemConfigV1" || name === "__createChemConfigV2" || name === "j" || name === "t")) {
          needed.add(name);
        }
      },
    });
    return [...needed].sort();
  }

  // Load metadata catalogs
  const expJson = JSON.parse(fs.readFileSync(EXP_JSON, "utf8")).experiments;
  const expMetaByScene = new Map(expJson.map((e) => [e.scene, e]));
  const srcCatalog = JSON.parse(fs.readFileSync(CATALOG_SRC_JSON, "utf8")).scenes;

  const apparatusUsage = new Map(APPARATUS_DEFINITIONS.map((a) => [a.id, []]));
  const allManifests = [];
  const bySubject = { physics: [], chemistry: [], biology: [], geography: [] };

  // Emit each of the 143 experiment modules
  for (const [id, desc] of sceneDescriptors.entries()) {
    const meta = expMetaByScene.get(id);
    if (!meta) throw new Error("Missing metadata in data/experiments.json for scene: " + id);
    const catMeta = srcCatalog[id] || {};
    const subj = meta.subject;
    const expDir = path.join(OUT_DIR, "experiments", subj, id);

    // Partition exclusive statements between model.js and scene.js
    const mTrans = sceneModelTransitive.get(id);
    const sTrans = sceneSceneTransitive.get(id);
    const allTrans = new Set([...mTrans, ...sTrans]);

    // Check which apparatus components appear or are anchored in this experiment
    const usedApparatus = [];
    for (const spec of APPARATUS_DEFINITIONS) {
      let matched = false;
      if (Array.isArray(spec.usedInAnchorScenes)) {
        matched = spec.usedInAnchorScenes.includes(id);
      } else {
        const info = declMap.get(spec.internal);
        if (info && allTrans.has(info.stmtIdx)) matched = true;
      }
      if (matched) {
        usedApparatus.push(spec.exportName);
        apparatusUsage.get(spec.id).push(id);
      }
    }

    const modelExclIdxs = [...mTrans].filter((idx) => !sharedStmtSet.has(idx)).sort((a, b) => a - b);
    const modelExclSet = new Set(modelExclIdxs);
    const sceneExclIdxs = [...sTrans].filter((idx) => !sharedStmtSet.has(idx) && !modelExclSet.has(idx)).sort((a, b) => a - b);

    // --- 1) Build model.js ---
    const modelLocalNames = new Set(["experimentConfig", "_unusedScene"]);
    const modelStmts = modelExclIdxs.map((idx) => {
      for (const n of stmtBindings.get(idx)) modelLocalNames.add(n);
      return t.cloneNode(body[idx], true);
    });
    if (desc.buildModelStmts) {
      modelStmts.push(...desc.buildModelStmts());
    } else {
      modelStmts.push(desc.buildModelAst());
    }

    const modelSharedImports = collectNeededSharedImports(modelStmts, modelLocalNames);
    const modelExportedLocals = [];
    for (const idx of modelExclIdxs) {
      for (const n of stmtBindings.get(idx)) modelExportedLocals.push(n);
    }

    const modelImportLine = modelSharedImports.length
      ? `import { ${modelSharedImports.join(", ")} } from "../../../_shared/runtime.js";\n\n`
      : "";
    const modelExtraExports = modelExportedLocals.length
      ? `\nexport { ${modelExportedLocals.join(", ")} };\n`
      : "";
    const modelCode =
      `// 仿真模型与实验配置：${meta.title} (${id})\n` +
      modelImportLine +
      generate(t.program(modelStmts), { compact: false }).code +
      "\n" +
      modelExtraExports;

    writeFileEnsure(path.join(expDir, "model.js"), modelCode);

    // --- 2) Build scene.js ---
    const sceneLocalNames = new Set(["Scene"]);
    const sceneStmts = sceneExclIdxs.map((idx) => {
      for (const n of stmtBindings.get(idx)) sceneLocalNames.add(n);
      return t.cloneNode(body[idx], true);
    });

    // Build Scene export
    if (desc.sceneExprNode.type === "Identifier" && (sceneLocalNames.has(desc.sceneExprNode.name) || sharedExportNames.has(desc.sceneExprNode.name))) {
      sceneStmts.push(
        t.variableDeclaration("const", [t.variableDeclarator(t.identifier("Scene"), t.cloneNode(desc.sceneExprNode, true))])
      );
    } else {
      sceneStmts.push(
        t.variableDeclaration("const", [t.variableDeclarator(t.identifier("Scene"), t.cloneNode(desc.sceneExprNode, true))])
      );
    }

    // Determine imports needed from _shared/runtime.js vs ./model.js
    const allRefsInScene = collectNeededSharedImports(
      sceneStmts,
      new Set([...sceneLocalNames]) // don't treat model exports as local here
    );
    // Also detect any refs from modelExportedLocals!
    const sceneWrap = generate(t.program(sceneStmts), { compact: false }).code;
    const sceneSubAst = parser.parse(sceneWrap, { sourceType: "module", plugins: ["jsx"] });
    const modelLocalSetOnly = new Set(modelExportedLocals);
    const modelImportsForScene = new Set();
    const runtimeImportsForScene = new Set(allRefsInScene);
    traverse(sceneSubAst, {
      Identifier(p) {
        if (!isVarUse(p)) return;
        const name = p.node.name;
        const b = p.scope.getBinding(name);
        if (!b) {
          if (modelLocalSetOnly.has(name)) {
            modelImportsForScene.add(name);
            runtimeImportsForScene.delete(name);
          } else if (sharedExportNames.has(name) || name === "__resolvePublicAsset") {
            runtimeImportsForScene.add(name);
          }
        }
      },
    });

    const sceneImportsStr =
      (runtimeImportsForScene.size
        ? `import { ${[...runtimeImportsForScene].sort().join(", ")} } from "../../../_shared/runtime.js";\n`
        : "") +
      (modelImportsForScene.size
        ? `import { ${[...modelImportsForScene].sort().join(", ")} } from "./model.js";\n`
        : "");

    const sceneCode =
      `// 3D 交互场景组件：${meta.title} (${id})\n` +
      (sceneImportsStr ? sceneImportsStr + "\n" : "") +
      generate(t.program(sceneStmts), { compact: false }).code +
      `\n\nexport { Scene };\nexport default Scene;\n`;

    writeFileEnsure(path.join(expDir, "scene.js"), sceneCode);

    // --- 3) Build manifest.json ---
    const assets = [];
    const checkAssetStr = modelCode + "\n" + sceneCode;
    for (const img of ["earth-day.jpg", "lroc-color.jpg", "lola-relief.jpg", "moon-nearside.jpg"]) {
      if (checkAssetStr.includes(img)) assets.push(`public/geography/${img}`);
    }
    if (checkAssetStr.includes("heart-volume.worker")) {
      assets.push("public/assets/heart-volume.worker-DbPF_SIE.js");
    }

    const manifest = {
      id: meta.id,
      sceneId: id,
      title: meta.title,
      subject: subj,
      subjectZh: SUBJECT_ZH[subj] || subj,
      stage: meta.stage,
      stageZh: STAGE_ZH[meta.stage] || meta.stage,
      topic: meta.topic || "",
      access: meta.access || "open",
      summary: meta.summary || "",
      model: catMeta.model || meta.title,
      goal: catMeta.goal || "",
      camera: catMeta.camera || null,
      target: catMeta.target || null,
      defaults: catMeta.defaults || {},
      fields: catMeta.fields || [],
      presets: catMeta.presets || [],
      headers: catMeta.headers || [],
      hasSimulation: Boolean(catMeta.simulation || catMeta.hasSimulation),
      environment: catMeta.environment || null,
      sharedApparatus: usedApparatus,
      assets,
      entry: "./index.js",
      sceneModule: "./scene.js",
      modelModule: "./model.js",
      sourceOrigin: `recovered/src/lab-workspace-Cy8SAFjC.js#L${desc.sourceLine}`,
    };
    writeFileEnsure(path.join(expDir, "manifest.json"), JSON.stringify(manifest, null, 2) + "\n");
    allManifests.push(manifest);
    bySubject[subj].push(manifest);

    // --- 4) Build index.js ---
    const indexCode = `import { mountExperiment, Viewport3D } from "../../../_shared/runtime.js";
import { experimentConfig } from "./model.js";
import { Scene } from "./scene.js";

export const manifest = ${JSON.stringify(manifest, null, 2)};

export const experiment = {
  ...experimentConfig,
  Scene,
};

export function mount(container, options = {}) {
  return mountExperiment(experiment, container, options);
}

export { Scene, Viewport3D };
export default experiment;
`;
    writeFileEnsure(path.join(expDir, "index.js"), indexCode);

    // --- 5) Build README.md (遵守 AGENTS.md 四段式与相对链接可解析) ---
    const fieldLines = (manifest.fields || []).map(
      (f) => `- \`${f.key}\`（${f.label}）：${f.min} ~ ${f.max} ${f.unit || ""}`
    );
    const apparatusList = usedApparatus.length
      ? usedApparatus.map((a) => `\`${a}\``).join("、")
      : "仅基础几何与运行时原语";
    const expReadme = `# ${meta.title}（\`${id}\`）

## 职责

独立封装的「${meta.title}」（${manifest.subjectZh} · ${manifest.stageZh} · ${manifest.topic || "实验"}）3D 交互实验组件模块，供外部工程与 Agent 按单实验粒度直接引入、渲染或调用求解模型。

## 内容与接口

- [\`index.js\`](index.js)：统一组件入口，导出 \`experiment\`、\`Scene\`、\`manifest\`、\`Viewport3D\` 与 \`mount(container, options)\`
- [\`scene.js\`](scene.js)：React Three Fiber 三维交互场景 \`Scene\`（提取自原 \`lab-workspace\` 第 ${desc.sourceLine} 行）
- [\`model.js\`](model.js)：实验参数、预设、原理、\`result()\` 与 \`record()\` 仿真模型 \`experimentConfig\`
- [\`manifest.json\`](manifest.json)：Agent 机读参数/表头/器材契约

### 可调参数

${fieldLines.length ? fieldLines.join("\n") : "- 无独立滑块参数"}

### 复用的共享 3D 器材

- ${apparatusList}（定义见 [apparatus](../../../apparatus/README.md)）

## 与上下层的关系

- 所属学科目录：[${manifest.subjectZh}实验列表](../README.md)；依赖共享运行时 [\`_shared/runtime.js\`](../../../_shared/runtime.js)。

## 已知的坑与纪律

- 本目录由源仓库的 \`scripts/extract_components.mjs\` 基于 AST 自动抽离；本包为生成产物，请勿手改。
`;
    writeFileEnsure(path.join(expDir, "README.md"), expReadme);
  }

  // --- Emit per-apparatus folders + components/apparatus/index.js & catalog.json & README.md ---
  const apparatusCatalog = [];
  const byCategory = new Map(Object.keys(CATEGORY_ZH).map((c) => [c, []]));

  for (const spec of APPARATUS_DEFINITIONS) {
    const appDir = path.join(OUT_DIR, "apparatus", spec.id);
    const usedInExperiments = apparatusUsage.get(spec.id) || [];
    const categoryZh = CATEGORY_ZH[spec.category] || spec.category;

    const appManifest = {
      id: spec.id,
      exportName: spec.exportName,
      zhName: spec.zhName,
      category: spec.category,
      categoryZh,
      discipline: spec.discipline,
      sourceSymbol: spec.internal || null,
      author: spec.author || "extracted",
      description: spec.description,
      defaults: spec.defaults || {},
      propsSchema: spec.propsSchema || [],
      showBench: spec.showBench ?? true,
      needsTime: Boolean(spec.needsTime),
      interactiveToggle: spec.interactiveToggle || null,
      camera: spec.camera || [2.2, 2.3, 4.0],
      target: spec.target || [0, 1.05, 0],
      usedInCount: usedInExperiments.length,
      usedInExperiments,
      entry: "./index.js",
      componentModule: "./component.js",
    };

    const componentCode = generateApparatusComponentCode(spec);
    writeFileEnsure(path.join(appDir, "component.js"), componentCode);
    writeFileEnsure(path.join(appDir, "manifest.json"), JSON.stringify(appManifest, null, 2) + "\n");

    const appIndexCode = `// 独立 3D 仪器组件入口：${spec.zhName} (${spec.id})
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { ${spec.exportName} } from "./component.js";

export const manifest = ${JSON.stringify(appManifest, null, 2)};

export function mount(container, options = {}) {
  return mountApparatus(${spec.exportName}, manifest, container, options);
}

export const Component = ${spec.exportName};
export { ${spec.exportName}, Viewport3D };
export default ${spec.exportName};
`;
    writeFileEnsure(path.join(appDir, "index.js"), appIndexCode);

    const propsRows = (appManifest.propsSchema || []).map(
      (pr) => `| \`${pr.key}\` | \`${pr.type}\` | \`${JSON.stringify(pr.default)}\` | ${pr.desc} |`
    );
    const propsTable = propsRows.length
      ? `| 属性名 | 类型 | 默认值 | 说明 |\n|---|---|---|---|\n${propsRows.join("\n")}`
      : "- 仅标准空间变换属性（`at` / `rotation` / `scale`）";

    const usedLine = usedInExperiments.length
      ? usedInExperiments.slice(0, 10).map((s) => `\`${s}\``).join("、") + (usedInExperiments.length > 10 ? ` 等共 ${usedInExperiments.length} 项` : "")
      : "独立原语 / 复合组件";

    const appReadme = `# ${spec.zhName}（\`${spec.exportName}\` / \`${spec.id}\`）

## 职责

${spec.description}。可作为单个 3D 仪器独立挂载到任意 DOM 容器预览与调参，或在 React Three Fiber \`<Canvas>\` / \`<Viewport3D>\` 中自由拼装调用。

## 内容与接口

- [\`index.js\`](index.js)：独立入口，导出 \`${spec.exportName}\`、\`Component\`、\`manifest\`、\`Viewport3D\` 与 \`mount(container, options)\`
- [\`component.js\`](component.js)：独立封装的 R3F 三维组件（内置中心偏移与默认参数）
- [\`manifest.json\`](manifest.json)：Agent 机读参数契约与默认机位元数据

### 可配置 Props

${propsTable}

### 调用方式

\`\`\`js
import { mount, ${spec.exportName} } from "./3D/components/apparatus/${spec.id}/index.js";
const ctrl = mount("#stage", { props: ${JSON.stringify(spec.defaults || {})} });
\`\`\`

## 与上下层的关系

- 所属分类目录：[独立器材总表（${categoryZh}）](../README.md)；${spec.internal
      ? `共享原语来自 [\`_shared/runtime.js\`](../../_shared/runtime.js)（源符号 \`${spec.internal}\`）。`
      : "本件为手写 Three.js 几何（不依赖压缩符号），共用材质/几何原语见 [`_shared/lab-kit.js`](../../_shared/lab-kit.js)。"}
- 关联实验场景：${usedLine}。

## 已知的坑与纪律

- 本目录由源仓库的 \`scripts/extract_components.mjs\` 基于 \`scripts/apparatus_catalog.mjs\` 自动生成，请勿手改产物文件。
`;
    writeFileEnsure(path.join(appDir, "README.md"), appReadme);

    apparatusCatalog.push(appManifest);
    if (!byCategory.has(spec.category)) byCategory.set(spec.category, []);
    byCategory.get(spec.category).push(appManifest);
  }

  const apparatusReexports = APPARATUS_DEFINITIONS.map(
    (s) => `export { ${s.exportName} } from "./${s.id}/index.js";`
  ).join("\n");
  const apparatusImportsLocal = APPARATUS_DEFINITIONS.map(
    (s) => `import { ${s.exportName} } from "./${s.id}/index.js";`
  ).join("\n");
  const apparatusLoaderLines = APPARATUS_DEFINITIONS.map(
    (s) => `  ${JSON.stringify(s.id)}: () => import("./${s.id}/index.js"),`
  ).join("\n");

  const catalogLight = apparatusCatalog.map(({ usedInExperiments, ...rest }) => rest);

  const apparatusIndexCode = `// 可独立复用的单个 3D 实验室仪器与组件库（按一器材一文件夹拆分，React Three Fiber）
${apparatusImportsLocal}

${apparatusReexports}

export const APPARATUS_CATALOG = ${JSON.stringify(catalogLight, null, 2)};

export const APPARATUS_LOADERS = {
${apparatusLoaderLines}
};

export async function loadApparatus(id) {
  const loader = APPARATUS_LOADERS[id];
  if (!loader) throw new Error("Unknown apparatus component: " + id);
  return loader();
}

export async function mountApparatusById(id, container, options = {}) {
  const mod = await loadApparatus(id);
  return mod.mount(container, options);
}

export function listApparatus(filter = {}) {
  return APPARATUS_CATALOG.filter((item) => {
    if (filter.category && item.category !== filter.category) return false;
    if (filter.discipline && item.discipline !== filter.discipline) return false;
    return true;
  });
}

export default {
  ${APPARATUS_DEFINITIONS.map((s) => s.exportName).join(",\n  ")}
};
`;
  writeFileEnsure(path.join(OUT_DIR, "apparatus/index.js"), apparatusIndexCode);
  writeFileEnsure(path.join(OUT_DIR, "apparatus/catalog.json"), JSON.stringify({ total: apparatusCatalog.length, apparatus: apparatusCatalog }, null, 2) + "\n");

  const categorySections = [...byCategory.entries()]
    .map(([catKey, items]) => {
      const catZh = CATEGORY_ZH[catKey] || catKey;
      const rows = items
        .map((a) => `| \`${a.id}\` | [\`${a.exportName}\`](${a.id}/README.md) | ${a.zhName} | \`${Object.keys(a.defaults || {}).join(", ") || "at"}\` | ${a.usedInCount} 项 |`)
        .join("\n");
      return `### ${catZh}（${items.length} 个）\n\n| 目录 id | 导出组件 | 中文名称 | 核心属性 | 复用/关联 |\n|---|---|---|---|---|\n${rows}`;
    })
    .join("\n\n");

  const extractedApparatusCount = APPARATUS_DEFINITIONS.filter((s) => !s.author).length;
  const handwrittenApparatusCount = APPARATUS_DEFINITIONS.filter((s) => s.author === "handwritten").length;

  writeFileEnsure(
    path.join(OUT_DIR, "apparatus/README.md"),
    `# 3D/components/apparatus — ${apparatusCatalog.length} 个独立拆分的单个 3D 仪器/组件

## 职责

按 **一器材一目录** 封装了 **${apparatusCatalog.length} 个**可单独挂载、单独调参或自由组合的 3D 实验室仪器组件，分两批来源：

- **${extractedApparatusCount} 件「抽离件」**：从原站 143 个实验场景与共享层抽出（显式拆分了直流电压表 \`Voltmeter\` 与直流电流表 \`Ammeter\`，并把原先散落在单实验内部的滑动变阻器 \`SlidingRheostat\`、定值电阻 \`FixedResistor\`、托盘天平 \`PanBalance\`、电子天平 \`ElectronicBalance\`、条形磁铁 \`BarMagnet\`、小磁针 \`MagneticCompass\`、凸透镜 \`ConvexLens\`、平面镜 \`PlaneMirror\`、三棱镜 \`TriangularPrism\`、螺旋测微器 \`Micrometer\`、螺线管 \`SolenoidCoil\`、电磁打点计时器 \`TickerTimer\`、直形冷凝管 \`LiebigCondenser\`、温度计 \`Thermometer\` 等全部抽离独立）。组件内部包一层 \`_shared/runtime.js\` 的压缩符号，\`manifest.sourceSymbol\` 记录来源符号。
- **${handwrittenApparatusCount} 件「手写件」**：原站没有、但初高中实验台必备的常规器材（电阻箱、多用电表、游标卡尺、秒表、光电门、漏斗、试管、显微镜、三球仪……），全部用原生 Three.js 几何手写，不使用压缩符号；源码在 [\`scripts/apparatus_src/\`](../../scripts/apparatus_src/)，共用材质见 [\`_shared/lab-kit.js\`](../_shared/lab-kit.js)。

## 内容

- [\`index.js\`](index.js)：统一导出全部 ${apparatusCatalog.length} 个仪器组件及 \`APPARATUS_CATALOG\`、\`APPARATUS_LOADERS\`、\`loadApparatus(id)\`、\`mountApparatusById(id, el, opts)\`、\`listApparatus(filter)\`
- [\`catalog.json\`](catalog.json)：全部 ${apparatusCatalog.length} 个独立器材的 props、默认机位与关联实验索引
- [\`gallery.html\`](../gallery.html)：按分类浏览、点击即挂载、可实时改参的静态总览页（用 \`npm run gallery\` 启动本地服务）

${categorySections}

## 与上下层的关系

- 上层入口：[组件库总览](../README.md)；底层渲染器与原语实现来自 [\`_shared/runtime.js\`](../_shared/runtime.js)。

## 已知的坑与纪律

- 独立调用 \`mount(container, options)\` 时默认附带实验桌面；如需纯悬空单仪器预览，传 \`{ showBench: false }\`。
- 含动态火焰/粒子的仪器（如 \`alcohol-lamp\`、\`flame\`、\`particle-cloud\`、\`gas-diffusion-cloud\`）在 \`mount()\` 时自动驱动实时动画时钟。
`
  );

  // --- Emit components/catalog.json & components/index.js ---
  const rootCatalog = {
    totalExperiments: allManifests.length,
    totalApparatus: apparatusCatalog.length,
    bySubject: {
      physics: bySubject.physics.length,
      chemistry: bySubject.chemistry.length,
      biology: bySubject.biology.length,
      geography: bySubject.geography.length,
    },
    experiments: allManifests.map((m) => ({
      id: m.id,
      sceneId: m.sceneId,
      title: m.title,
      subject: m.subject,
      subjectZh: m.subjectZh,
      stage: m.stage,
      stageZh: m.stageZh,
      topic: m.topic,
      path: `./experiments/${m.subject}/${m.sceneId}/index.js`,
      manifestPath: `./experiments/${m.subject}/${m.sceneId}/manifest.json`,
      defaults: m.defaults,
      fields: m.fields,
      sharedApparatus: m.sharedApparatus,
    })),
    apparatus: apparatusCatalog.map(({ usedInExperiments, ...rest }) => rest),
  };
  writeFileEnsure(path.join(OUT_DIR, "catalog.json"), JSON.stringify(rootCatalog, null, 2) + "\n");

  const loaderLines = allManifests
    .map((m) => `  ${JSON.stringify(m.sceneId)}: () => import("./experiments/${m.subject}/${m.sceneId}/index.js"),`)
    .join("\n");

  const rootIndexCode = `import { Viewport3D, mountExperiment, mountApparatus, ensureWorkspaceStyles, React, createRoot } from "./_shared/runtime.js";
import * as apparatus from "./apparatus/index.js";
import { loadApparatus, mountApparatusById, listApparatus, APPARATUS_LOADERS } from "./apparatus/index.js";

export const catalog = ${JSON.stringify(rootCatalog, null, 2)};

export const EXPERIMENT_LOADERS = {
${loaderLines}
};

export async function loadExperiment(sceneId) {
  const loader = EXPERIMENT_LOADERS[sceneId];
  if (!loader) throw new Error("Unknown experiment component: " + sceneId);
  return loader();
}

export async function mountById(sceneId, container, options = {}) {
  const mod = await loadExperiment(sceneId);
  return mod.mount(container, options);
}

export function listExperiments(filter = {}) {
  return catalog.experiments.filter((item) => {
    if (filter.subject && item.subject !== filter.subject) return false;
    if (filter.stage && item.stage !== filter.stage) return false;
    if (filter.apparatus && !item.sharedApparatus.includes(filter.apparatus)) return false;
    return true;
  });
}

export {
  apparatus,
  APPARATUS_LOADERS,
  loadApparatus,
  mountApparatusById,
  listApparatus,
  Viewport3D,
  mountExperiment,
  mountApparatus,
  ensureWorkspaceStyles,
  React,
  createRoot,
};
`;
  writeFileEnsure(path.join(OUT_DIR, "index.js"), rootIndexCode);

  // --- Emit README.md for _shared/, experiments/, and each subject dir ---
  writeFileEnsure(
    path.join(OUT_DIR, "_shared/README.md"),
    `# 3D/components/_shared — 共享 3D 运行时与厂商桥接层

## 职责

为全量 143 个独立实验组件与 ${apparatusCatalog.length} 个独立器材组件提供无副作用的共享 Three.js / React / React Three Fiber 运行时（\`Viewport3D\`、材质、光照舞台、生物与化学配置构造器、\`mountExperiment\` 挂载器）。

## 内容

- [\`runtime.js\`](runtime.js)：共享 3D 核心运行时（含 ${sharedExportNames.size} 个共享原语导出与 \`__resolvePublicAsset\` 本地资源解析）
- [\`vendor-index.js\`](vendor-index.js)：基于 \`recovered/src/index-DbRby0u2.js\` 剥离 \`#root\` 自动挂载副作用后的 React DOM + 图标导出桥接
- [\`vendor-scene-boundary.js\`](vendor-scene-boundary.js)：R3F \`Canvas\`、\`useFrame\`、\`useThree\` 与错误边界桥接
- [\`lab-workspace.css\`](lab-workspace.css)：3D 舞台 HUD 与浮动标签样式
- [\`lab-kit.js\`](lab-kit.js)：手写器材共用的 Three.js 几何原语（\`P.box/cyl/sph/tor/cone/plane/disc/cap\`）与 30+ 材质预设（钢、黄铜、玻璃、木、橡胶、陶瓷、水银、岩浆……），源码在源仓库的 \`scripts/templates/lab-kit.js\`
- [\`vendor/\`](vendor/)：内置的 React 桥（\`react-core-*.js\`）、Three.js（\`three-core-*.js\`）与心脏体积 Web Worker，运行时从这里 import，不再回指 \`../public/assets\`
- [\`assets/geography/\`](assets/geography/)：地球与月球贴图（\`earth-day.jpg\`、\`lroc-color.jpg\`、\`lola-relief.jpg\`、\`moon-nearside.jpg\`），由 \`__resolvePublicAsset\` 解析到包内
- **自包含**：以上 vendor 与 assets 都在包内，\`components/\` 可单独拷走；唯一要求是经 HTTP 打开（\`node serve.mjs\`）

## 与上下层的关系

- 上层入口：[组件库总览](../README.md)；底层复用源仓库 \`recovered/src/\` 的 \`three-core\` 与 \`react-core\`。

## 已知的坑与纪律

- \`vendor-index.js\` 已移除原入口自动执行 \`createRoot(#root)\` 的副作用，允许任何页面或测试环境安全静态 import。
- \`runtime.js\` 生成时打了一处补丁：OrbitControls 的桌面端最近距离由原站的 \`4 m\` 放宽到 \`1.2 m\`，否则试管、镜片、表头这类小器材既看不全也缩放不进去。补丁在 \`extract_components.mjs\` 里有断言，模式匹配不到会直接报错，不会静默失效。
- \`lab-kit.js\` 与 \`gallery.html\` 是从 \`scripts/templates/\` 拷入的，改模板后要重跑生成。
`
  );

  for (const subj of ["physics", "chemistry", "biology", "geography"]) {
    const items = bySubject[subj];
    const rows = items
      .map((m) => `| \`${m.sceneId}\` | [${m.title}](${m.sceneId}/README.md) | ${m.stageZh} | ${m.sharedApparatus.slice(0, 4).join("、") || "基础原语"} |`)
      .join("\n");
    writeFileEnsure(
      path.join(OUT_DIR, "experiments", subj, "README.md"),
      `# ${SUBJECT_ZH[subj]} 3D 实验组件（${items.length} 项）

## 职责

汇总 ${SUBJECT_ZH[subj]}学科全部 **${items.length} 项** 已按单实验粒度抽离的三维交互组件。

## 内容

| sceneId | 实验名称 | 学段 | 主要复用器材 |
|---|---|---|---|
${rows}

## 与上下层的关系

- 上层目录：[实验组件总表](../README.md)。

## 已知的坑与纪律

- 每个子目录均包含可单独引入的 \`index.js\`、\`scene.js\`、\`model.js\` 与 \`manifest.json\`。
`
    );
  }

  writeFileEnsure(
    path.join(OUT_DIR, "experiments/README.md"),
    `# 3D/components/experiments — 143 项分学科独立实验组件

## 职责

按学科分目录存放全部 **143 个**从 \`lab-workspace\` 抽离出的独立 3D 实验模块，每个实验独享一个文件夹，内含独立的 3D \`Scene\` 组件、仿真 \`model\`、机读 \`manifest.json\` 与单入口 \`index.js\`。

## 内容

- [物理（60 项）](physics/README.md)
- [化学（45 项）](chemistry/README.md)
- [生物（23 项）](biology/README.md)
- [地理（15 项）](geography/README.md)

## 与上下层的关系

- 上层入口：[组件库总览](../README.md)；公共依赖：[共享运行时](../_shared/README.md) 与 [独立器材库](../apparatus/README.md)。

## 已知的坑与纪律

- 全部 143 个子目录均由 \`scripts/extract_components.mjs\` 生成并配齐 \`README.md\`。
`
  );

  writeFileEnsure(
    path.join(OUT_DIR, "README.md"),
    `# 3D/components — 模块化 3D 实验与独立器材组件库

## 职责

将 \`3D/recovered/src/lab-workspace-Cy8SAFjC.js\` 拆解为 **按单个实验独立封装（143 套）+ 按单个 3D 仪器语义化复用（${apparatusCatalog.length} 个）** 的标准 ES 模块组件库，方便后续 Agent 检索、单模块阅读、修改或按需挂载渲染。器材部分由 **${extractedApparatusCount} 件抽离件 + ${handwrittenApparatusCount} 件手写的课标常规器材** 组成。

## 内容

- [\`index.js\`](index.js)：统一入口，导出 \`EXPERIMENT_LOADERS\`、\`loadExperiment(id)\`、\`mountById(id, el, opts)\`、\`listExperiments(filter)\`、\`apparatus\` 与 \`catalog\`
- [\`catalog.json\`](catalog.json)：143 个实验 + ${apparatusCatalog.length} 个独立器材的全量机读索引
- [\`experiments/\`](experiments/README.md)：按 \`physics\`(60) / \`chemistry\`(45) / \`biology\`(23) / \`geography\`(15) 分组存放的 **143 个独立实验目录**（各含 \`index.js\` / \`scene.js\` / \`model.js\` / \`manifest.json\` / \`README.md\`）
- [\`apparatus/\`](apparatus/README.md)：**${apparatusCatalog.length} 个一器材一目录独立 3D 仪器/台面原语组件**（如 \`Voltmeter\`、\`Ammeter\`、\`SlidingRheostat\`、\`FixedResistor\`、\`SpringDynamometer\`、\`PanBalance\`、\`BarMagnet\`、\`ConvexLens\`、\`AlcoholLamp\`、\`LiebigCondenser\` 等）
- [\`gallery-standalone.html\`](gallery-standalone.html)：**单文件免服务版总览页（约 5.23 MB）**——内置全部 ${apparatusCatalog.length} 个器材 + ${allManifests.length} 套实验、Three/React、贴图与样式，**可直接鼠标双击用 \`file://\` 打开**，无需 Node.js 或本地服务器
- [\`gallery.html\`](gallery.html)：模块化 ESM 版总览页——左侧分类/搜索，右侧单件挂载 + 实时改参（需 HTTP 打开）
- [\`start.bat\`](start.bat) / [\`start.sh\`](start.sh)：**双击即用**的启动器，内部调用 \`node serve.mjs --open\` 并自动打开浏览器（用于 \`gallery.html\` 与 ESM 源码开发）
- [\`serve.mjs\`](serve.mjs)：**包内自带的零依赖静态服务**（以本目录为根），\`node serve.mjs\` 后访问 \`http://127.0.0.1:4180/gallery.html\`
- [\`USAGE.md\`](USAGE.md)：人读的使用说明（三种调用方式、API、manifest 契约、限制）
- [\`AGENTS.md\`](AGENTS.md)：**Agent 调用契约**（读索引 → 选 id → 加载 → 挂载 → 改参 → 卸载）
- [\`manifest.schema.json\`](manifest.schema.json)：器材 manifest 的 JSON Schema
- [\`_shared/\`](_shared/README.md)：共享 Three.js / R3F / 材质 / 光源 / \`Viewport3D\` 运行时与实验挂载器；手写器材共用的几何/材质套件在 [\`_shared/lab-kit.js\`](_shared/lab-kit.js)

## 自包含

- 本目录**可以单独拷走运行**，支持两种交付形态：
  1. **直接打开看**：拷走单一文件 \`gallery-standalone.html\`，鼠标双击即可在浏览器 \`file://\` 离线查看与交互全部 ${apparatusCatalog.length} 个器材 + ${allManifests.length} 套实验；
  2. **给项目/Agent 按模块集成**：拷走整个 \`components/\` 目录，React / Three 的 vendor、Web Worker、地理贴图都在 \`_shared/\` 内，不引用 \`../public/\`，运行时零外网请求；通过自带 \`node serve.mjs\`（或任意静态 HTTP 服务）访问 ESM 模块即可。

## 与上下层的关系

- 本目录是**自包含交付包**：React/Three vendor、Worker 与贴图都在 \`_shared/\` 内，可单独拷贝运行（\`node serve.mjs\`）。
- 在源仓库中，它由 \`3D/scripts/extract_components.mjs\` 从 \`3D/recovered/src/lab-workspace-Cy8SAFjC.js\` 抽离生成；这两处仅用于回溯，包内运行不依赖它们。

## 已知的坑与纪律

- 本目录与原全站运行入口（[\`../server.mjs\`](../server.mjs) + [\`../public/\`](../public/README.md)）相互独立，不影响原站 \`npm start\` 与 \`npm run verify\`；修改源码提取逻辑请改 [\`../scripts/extract_components.mjs\`](../scripts/extract_components.mjs) 后重跑生成。
- **想双击直接打开看**：打开 [\`gallery-standalone.html\`](gallery-standalone.html)。**不要直接鼠标双击 [\`gallery.html\`](gallery.html)**：浏览器禁止 \`file://\` 页面加载 ES Module，原版总览页需要通过本目录的 \`start.bat\` 或 \`node serve.mjs\` 启动。
- **重跑会整目录重建**：\`components/\` 下不要手改产物。手写器材的源码在 [\`../scripts/apparatus_src/\`](../scripts/apparatus_src/)，元数据在 [\`../scripts/apparatus_extra.mjs\`](../scripts/apparatus_extra.mjs)；\`_shared/lab-kit.js\` 与 \`gallery.html\` 也从 [\`../scripts/templates/\`](../scripts/templates/) 拷入。
`
  );

  // USAGE / AGENTS / manifest schema：给使用者和 Agent 的契约文档，随包交付
  const docVars = {
    __TOTAL__: String(apparatusCatalog.length),
    __EXTRACTED__: String(extractedApparatusCount),
    __HANDWRITTEN__: String(handwrittenApparatusCount),
    __EXPERIMENTS__: String(allManifests.length),
  };
  for (const name of ["USAGE.md", "AGENTS.md"]) {
    let text = fs.readFileSync(path.join(ROOT, "scripts/templates", name), "utf8");
    for (const [k, v] of Object.entries(docVars)) text = text.replaceAll(k, v);
    writeFileEnsure(path.join(OUT_DIR, name), text);
  }
  writeFileEnsure(
    path.join(OUT_DIR, "manifest.schema.json"),
    fs.readFileSync(path.join(ROOT, "scripts/templates/manifest.schema.json"), "utf8")
  );

  await buildStandaloneHtml();
  console.log("Component extraction complete!");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
