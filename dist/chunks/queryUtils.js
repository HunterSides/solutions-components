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
async function F(t, e) {
  let n = [];
  const s = t ? t.map((r) => b(r, e)) : [Promise.resolve()];
  return (await Promise.all(s)).forEach((r) => {
    n = [...n, ...r || []];
  }), n;
}
async function f(t, e, n, s, u, r) {
  const o = e.capabilities?.query.maxRecordCount || 1e3, q = 0;
  t.length === 0 && (t = await e.queryObjectIds());
  const c = e.createQuery();
  if (c.returnGeometry = s, c.objectIds = t.slice(q, o), u && (c.outSpatialReference = u), r) {
    const l = e.fields.map((a) => a.name.toLowerCase());
    c.outFields = r.filter((a) => l.indexOf(a.toLowerCase()) > -1);
  }
  const d = await e.queryFeatures(c);
  n = n.concat(d.features);
  const y = t.slice(o, t.length);
  return y.length > 0 ? f(y, e, n, s, u, r) : Promise.resolve(n);
}
async function I(t, e) {
  const n = e.globalIdField;
  if (!n)
    return [];
  const s = e.createQuery();
  return s.returnGeometry = !1, s.outFields = [e.objectIdField], s.where = t.map((r) => `${n} = '${r}'`).join(" or "), (await e.queryFeatures(s)).features;
}
async function m(t, e, n, s) {
  const u = e.capabilities?.query.maxRecordCount || 1e3, r = e.createQuery();
  r.start = t, r.num = u, r.geometry = n;
  const o = await e.queryFeatures(r);
  return s[e.id] = s[e.id].concat(o.features), o.exceededTransferLimit ? m(t += u, e, n, s) : Promise.resolve(s);
}
async function p(t, e) {
  const n = e.createQuery();
  return n.objectIds = t, e.queryExtent(n);
}
function w(t, e) {
  return [...i(t, "polygon", e), ...i(t, "polyline", e), ...i(t, "point", e)];
}
function i(t, e, n) {
  const s = t?.filter((u) => u.type === e) || [];
  return s.length <= 1 ? s : [n.union(s)];
}
async function b(t, e) {
  const n = e.createQuery();
  return n.spatialRelationship = "intersects", n.geometry = t, e.queryObjectIds(n);
}
export {
  m as a,
  I as b,
  f as c,
  F as d,
  w as g,
  p as q
};
