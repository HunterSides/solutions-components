import { q as y } from "./queryUtils.js";
import { a as c } from "./interfaces.js";
/*! All material copyright Esri, All Rights Reserved, unless otherwise specified.
See https://js.arcgis.com/6.0/esri/copyright.txt for details.
v6.0.0 */
/**
 * @license
 * Copyright 2025 Esri
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *    http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */
async function b(a, e) {
  let t;
  return await a.when(() => {
    t = a.map.allLayers.toArray().reduce((s, n) => ((n.type === "feature" || n?.type === "subtype-group") && (s[n.id] = {
      name: n.title,
      supportsUpdate: void 0
    }), s), {});
  }), l(e, t, a);
}
async function m(a, e) {
  let t;
  return await a.when(() => {
    t = a.map.allTables.toArray().reduce((s, n) => (s[n.id] = {
      name: n.title,
      supportsUpdate: void 0
    }, s), {});
  }), l(e, t, a);
}
async function l(a, e, t) {
  if (a) {
    const s = {}, n = Object.keys(e);
    for (let i = 0; i < n.length; i++) {
      const o = n[i], r = await f(t, o);
      r && (await r.load(), await r.when(), s[o] = {
        name: e[o].name,
        supportsUpdate: r.editingEnabled && r.capabilities?.operations.supportsUpdate
      });
    }
    return s;
  } else
    return e;
}
async function p(a, e) {
  const t = await f(a, e);
  return t ? await a.whenLayerView(t) : void 0;
}
async function f(a, e) {
  let t = [];
  return await a?.when(() => {
    t = [...a.map.allLayers.toArray(), ...a.map.allTables.toArray()].filter((s) => s.id === e);
  }), t.length > 0 ? t[0] : void 0;
}
async function T(a) {
  const e = a.map.allLayers.filter((s) => s.type === "feature").toArray().map((s) => s);
  let t = [];
  return await a.when(() => {
    t = e.map((s) => a.whenLayerView(s));
  }), await Promise.allSettled(t), e;
}
async function I(a) {
  const e = a.map.allTables.toArray();
  let t = [];
  return await a.when(() => {
    t = e.map((s) => s.load());
  }), await Promise.allSettled(t), e;
}
async function A(a, e, t, s = !1, n = 0) {
  return s && (await h(a, e, t, !1, void 0, n), await new Promise((i) => setTimeout(i, 1e3))), e.highlight(a);
}
async function L(a) {
  const e = d(a);
  return Object.keys(e).reduce((t, s) => {
    const n = e[s];
    return t.push(n.layerView.highlight(n.ids)), t;
  }, []);
}
function d(a) {
  return a.reduce((e, t) => {
    const s = t.layerView, n = s?.layer.id;
    return n && Object.keys(e).indexOf(n) > -1 ? e[n].ids = [.../* @__PURE__ */ new Set([...t.selectedIds, ...e[n].ids])] : n && (e[n] = {
      layerView: s,
      ids: t.selectedIds
    }), t.workflowType === c.REFINE && Object.keys(t.refineInfos).forEach((i) => {
      const o = t.refineInfos[i];
      Object.keys(e).indexOf(i) > -1 && (e[i].ids = [.../* @__PURE__ */ new Set([...o.addIds, ...e[i].ids])], e[i].ids = e[i].ids.filter((r) => o.removeIds.indexOf(r) < 0));
    }), e;
  }, {});
}
async function u(a, e, t) {
  const s = {
    objectIds: a
  };
  e.featureEffect = {
    ...t,
    filter: s
  }, setTimeout(() => {
    e.featureEffect = void 0;
  }, 1300);
}
async function h(a, e, t, s = !0, n, i = 0) {
  const o = await y(a, e.layer), r = { target: o.extent };
  o.count === 1 && e.layer.geometryType === "point" && i && (r.scale = i), await t.goTo(r), s && await u(a, e, n);
}
export {
  d as a,
  h as b,
  A as c,
  f as d,
  b as e,
  m as f,
  p as g,
  L as h,
  T as i,
  I as j
};
