import { C as g } from "./interfaces.js";
import { getProp as I, getPropWithDefault as y } from "@esri/solution-common";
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
function O(t) {
  return t.reduce((n, d) => {
    const i = d.item.title || d.item.name;
    if (d.type === "Feature Service" && (d.item.typeKeywords || []).indexOf("View Service") < 0 && n.indexOf(i) < 0) {
      const e = I(d, "properties.service.spatialReference.wkid");
      n.push({ id: d.itemId, name: i, enabled: e.toString().startsWith(g), wkid: e });
    }
    return n;
  }, []);
}
function w(t) {
  const n = v(t), d = n.reduce((i, e) => (i.push(e.id), i), []);
  return t.reduce((i, e) => {
    if (d.indexOf(e.itemId) > -1) {
      const r = n.filter((s) => s.id === e.itemId);
      i.push(h(e, t, r[0].dependencies));
    }
    return i;
  }, []);
}
function v(t) {
  const n = [];
  function d(o, u) {
    const c = o.findIndex((a) => u === a.itemId);
    return c >= 0 ? o[c] : null;
  }
  function i(o, u, c = []) {
    const a = d(t, o);
    if (a) {
      const m = {
        id: o,
        dependencies: []
      };
      c.indexOf(o) < 0 && (c.push(o), a.dependencies.forEach((l) => {
        const p = e.indexOf(l);
        p >= 0 && e.splice(p, 1), i(l, m.dependencies, c);
      })), u.push(m);
    }
  }
  let e = S(t);
  const r = t.filter((o) => e.indexOf(o.itemId) < 0).sort((o, u) => u.dependencies.length - o.dependencies.length);
  e = e.concat(r.map((o) => o.itemId));
  let s = e.shift();
  for (; typeof s < "u"; )
    i(s, n), s = e.shift();
  return n;
}
function b(t) {
  return [
    {
      id: "",
      title: t.geocodeUrl,
      value: "{{organization.helperServices.geocode:getDefaultLocatorURL}}"
    },
    {
      id: "",
      title: t.geometryUrl,
      value: "{{organization.helperServices.geometry.url}}"
    },
    {
      id: "",
      title: t.portalBaseUrl,
      value: "{{portalBaseUrl}}"
    },
    {
      id: "",
      title: t.routeUrl,
      value: "{{organization.helperServices.route.url}}"
    },
    {
      id: "",
      title: t.solutionItemExtent,
      value: "{{solutionItemExtent}}"
    }
  ];
}
function T(t, n) {
  const d = [];
  return t.forEach((i) => {
    const e = {
      id: i.itemId,
      title: i.item.title || i.item.name,
      type: i.type,
      value: void 0,
      dependencies: [
        {
          id: i.itemId,
          title: n.itemId,
          value: `{{${i.itemId}.itemId}}`
        }
      ]
    };
    i.item.url && e.dependencies.push({
      id: i.itemId,
      title: n.url,
      value: `{{${i.itemId}.url}}`
    }), i.type === "Feature Service" && (e.dependencies.push({
      id: i.itemId,
      title: n.solutionExtent,
      value: `{{${i.itemId}.solutionExtent}}`
    }), f(i.properties.layers || [], e, i, n), f(i.properties.tables || [], e, i, n)), d.push(e);
  }), d;
}
function U(t, n) {
  const d = {};
  t.forEach((r) => {
    d[r.id] = r.enabled;
  });
  const i = I(n, "params.wkid.default"), e = y(n, "params.wkid.attributes.required", !1);
  return i ? {
    enabled: e,
    default: i,
    services: d
  } : {
    enabled: e,
    services: d
  };
}
function f(t, n, d, i) {
  t.forEach((e) => {
    const r = e.name && e.name.indexOf("||") > -1 ? e.name.split("||")[1].replace("}}", "").trim() : e.name;
    n.dependencies.push({
      id: d.itemId,
      title: `${r} (${i.id})`,
      value: `{{${d.itemId}.layer${e.id}.id}}`
    }), n.dependencies.push({
      id: d.itemId,
      title: `${r} (${i.name})`,
      value: `{{${d.itemId}.layer${e.id}.name||${r}}}`
    });
  });
}
function h(t, n, d) {
  return {
    id: t.itemId || "",
    title: t.item.title || "",
    dependencies: x(d, n),
    type: t.item.type || "",
    typeKeywords: t.item.typeKeywords || []
  };
}
function x(t, n) {
  const d = [], i = t.reduce((e, r) => (e.push(r.id), d.push(r), e), []);
  return n.reduce((e, r) => {
    const s = i.indexOf(r.itemId);
    return s > -1 && e.push(h(r, n, d[s].dependencies)), e;
  }, []);
}
function S(t) {
  const n = t.map((d) => d.itemId);
  return t.forEach((d) => {
    (d.dependencies || []).forEach((i) => {
      const e = n.indexOf(i);
      e >= 0 && n.splice(e, 1);
    });
  }), n;
}
export {
  U as a,
  T as b,
  b as c,
  w as d,
  O as g
};
