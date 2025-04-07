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
var H = /* @__PURE__ */ ((c) => (c.H = "H", c.M = "M", c.L = "L", c))(H || {}), O = /* @__PURE__ */ ((c) => (c[c.ALLIGATOR_CRACKING = 1] = "ALLIGATOR_CRACKING", c[c.BLEEDING = 2] = "BLEEDING", c[c.BLOCK_CRACKING = 3] = "BLOCK_CRACKING", c[c.BUMPS_SAGS = 4] = "BUMPS_SAGS", c[c.CORRUGATION = 5] = "CORRUGATION", c[c.DEPRESSION = 6] = "DEPRESSION", c[c.EDGE_CRACKING = 7] = "EDGE_CRACKING", c[c.REFLECTION_CRACKING = 8] = "REFLECTION_CRACKING", c[c.LANE_SHOULDER_DROP_OFF = 9] = "LANE_SHOULDER_DROP_OFF", c[c.LONG_TRANS_CRACKING = 10] = "LONG_TRANS_CRACKING", c[c.PATCHING_UTIL_CUT_PATCHING = 11] = "PATCHING_UTIL_CUT_PATCHING", c[c.POLISHED_AGGREGATE = 12] = "POLISHED_AGGREGATE", c[c.POTHOLES = 13] = "POTHOLES", c[c.RAILROAD_CROSSING = 14] = "RAILROAD_CROSSING", c[c.RUTTING = 15] = "RUTTING", c[c.SHOVING = 16] = "SHOVING", c[c.SLIPPAGE_CRACKING = 17] = "SLIPPAGE_CRACKING", c[c.SWELL = 18] = "SWELL", c[c.RAVELING = 19] = "RAVELING", c[c.WEATHERING = 20] = "WEATHERING", c))(O || {});
function L(c, n, o, t = !1) {
  const l = parseInt(c), a = H[n], u = parseFloat(o.toString());
  if (Number.isNaN(u) || u === 0)
    return "";
  const r = t === !0 || t.toString().toLowerCase() === "true";
  let e;
  switch (l) {
    case 1:
      e = b;
      break;
    case 2:
      e = k;
      break;
    case 3:
      e = K;
      break;
    case 4:
      e = U;
      break;
    case 5:
      e = F;
      break;
    case 6:
      e = p;
      break;
    case 7:
      e = x;
      break;
    case 8:
      e = B;
      break;
    case 9:
      e = j;
      break;
    case 10:
      e = W;
      break;
    case 11:
      e = q;
      break;
    case 12:
      e = E;
      break;
    case 13:
      e = z;
      break;
    case 14:
      e = J;
      break;
    case 15:
      e = Q;
      break;
    case 16:
      e = X;
      break;
    case 17:
      e = Y;
      break;
    case 18:
      e = Z;
      break;
    case 19:
      e = w;
      break;
    case 20:
      e = T;
      break;
  }
  if (e) {
    const C = e(a, Math.log10(u)), s = h(C), f = `${c}|${n}|${s}|${u}`;
    return r && (console.log(`Deduct value: ${C}`), console.log(`Rounded deduct value: ${s}`), console.log(`Formatted devduct value (type|severity|roundedDV|density): ${f}`)), f;
  } else
    return "";
}
function g(c, n = !1) {
  let o = c.indexOf("|") > -1 ? M(c, n) : c.split(",").map((a) => parseFloat(a));
  const t = n === !0 || n.toString().toLowerCase() === "true";
  let l = 0;
  if (o = o.filter((a) => Math.abs(a) > 0), o.length > 0) {
    const a = D(o, t);
    a !== void 0 && (l = 100 - h(a));
  }
  return l;
}
function M(c, n) {
  const o = {}, t = $(c), l = Object.keys(t).filter((a) => Object.keys(t[a]).length > 1);
  return l.length > 0 && l.forEach((a) => {
    let u, r, e, C, s, f;
    if (Object.keys(t[a]).forEach((d) => {
      d === "H" ? (u = t[a][d].deductValue, C = t[a][d].density) : d === "M" ? (r = t[a][d].deductValue, s = t[a][d].density) : (e = t[a][d].deductValue, f = t[a][d].density);
    }), u !== void 0 && r !== void 0 && e !== void 0 && C !== void 0 && s !== void 0 && f !== void 0) {
      const _ = (C && s && f ? V : P)(a, u, r, e, C, s, f, n);
      _ && (o[a] = _, n && (console.log("updates"), console.log(o)));
    }
  }), m(c, o);
}
function V(c, n, o, t, l, a, u, r) {
  const e = g(`${n},${o},${t}`, !0);
  r && (console.log("pci1"), console.log(e));
  const C = u + a, s = I(c, "M", C.toString(), n, r), f = a + l, d = I(c, "H", f.toString(), t, r), _ = u + l, R = I(c, "H", _.toString(), o, r), v = u + a + l, S = I(c, "H", v.toString(), 0, r);
  r && (console.log("low med pci2"), console.log(s.pci), console.log("med high pci2"), console.log(d.pci), console.log("low high pci2"), console.log(R.pci), console.log("low med high pci2"), console.log(S.pci));
  const N = [s, d, R, S].reduce((A, G) => G.pci > e && (!A || G.pci > A.pci) ? G : A, void 0);
  return N ? N.dv : void 0;
}
function P(c, n, o, t, l, a, u, r) {
  const s = g(`${n || o},${t || o}`, !0);
  r && (console.log("pci1"), console.log(s));
  const f = l || a, _ = f + (u || a), v = I(c, f === l ? "H" : "M", _.toString(), 0, r);
  return r && (console.log("pci2"), console.log(v.pci)), v.pci > s ? v.dv : void 0;
}
function I(c, n, o, t, l) {
  const u = L(c, n, o).split("|"), r = parseFloat(u[2]);
  return {
    pci: g(`${u[2]},${t}`, l),
    dv: t ? [r, t] : [r]
  };
}
function $(c) {
  return c.split(",").reduce((n, o) => {
    const t = o.split("|"), l = t[0], a = t[1], u = parseFloat(t[2]), r = parseFloat(t[3]);
    return n[l] || (n[l] = {}), n[l][a] = {
      deductValue: u,
      density: r
    }, n;
  }, {});
}
function m(c, n) {
  const o = [];
  return c.split(",").reduce((t, l) => {
    const a = l.split("|"), u = a[0], r = parseFloat(a[2]);
    return Object.keys(n).length > 0 && n[u] ? (o.push(u), t.push(...n[u]), delete n[u]) : o.indexOf(u) < 0 && t.push(r), t;
  }, []);
}
function i(c, n) {
  return n.reduce((o, t, l) => o += l === 0 ? t : l === 1 ? t * c : t * Math.pow(c, l), 0);
}
function h(c) {
  return Math.round(c * 10) / 10;
}
function b(c, n) {
  return i(n, c === "H" ? [30.71, 29.22, 9.407, -6.981, -2.158, 3.047, -0.6578] : c === "M" ? [21.62, 21.32, 5.194, -1.343, 0.2341] : [11.31, 16.05, 7.572, -1.471]);
}
function k(c, n) {
  return i(n, c === "H" ? [5.343, 6.927, 7.926, 4.265, -0.7582] : c === "M" ? [2.38, 5.483, 4.128, 0.8366, 0.03659, 0.1052] : [0.01391, 0.5079, 1.576, 1.191, 0.1329, 0.03823]);
}
function K(c, n) {
  return i(n, c === "H" ? [7.926, 11.93, 8.826, 3.432, -1.382] : c === "M" ? [2.587, 9.142, 6.647, -0.455, -0.2439, 0.1107] : [0.646, 4.002, 4.2, 0.4987, -0.06269]);
}
function U(c, n) {
  return i(n, c === "H" ? [52.77, 38.07, 8.964, -0.4148, -1.589, 2.478] : c === "M" ? [24.66, 27.86, 15.73, 3.295, -5.27, 5.921, 7.959] : [8.768, 13.79, 7.064, 7.455, 6.041, -1.739, -1.371]);
}
function F(c, n) {
  return i(n, c === "H" ? [34.21, 21.59, 1.863, 6.141, -0.687, -1.885, 0.4916] : c === "M" ? [15.78, 19.69, 6.276, -2.124, 0.5868, 0.06045] : [2.173, 5.609, 5.976, -0.7348, -0.2172, 1.494, -0.5659]);
}
function p(c, n) {
  return i(n, c === "H" ? [17.84, 5.904, 9.406, 18.28, -2.753, -7.798, 2.402] : c === "M" ? [8.471, 3.171, 10.25, 12.2, -0.9687, -4.601, 1.079] : [4.836, -0.7572, 4.786, 12.39, 1.233, -4.871, 0.9749]);
}
function x(c, n) {
  return i(n, c === "H" ? [14.99, 13.5, 10.62, 5.15, -1.792, -2.826] : c === "M" ? [9.177, 10.26, 5.704, -0.6812, -0.8588, 0.2123] : [3.049, 4.802, 4.058, -0.3556, -1.55, 1.02]);
}
function B(c, n) {
  return i(n, c === "H" ? [14.99, 17.21, 27.63, 31.13, -20.94, -18.82, 9.985] : c === "M" ? [9.9193, 10.88, 8.073, 14.8, -3.792, -9.583, 3.651] : [2.356, 6.664, 3.717, -1.393, 1.94, 1.785, -0.9707]);
}
function j(c, n) {
  return i(n, c === "H" ? [7.549, 6.907, 7.284, 9.304, 2.064] : c === "M" ? [4.02, 1.744, 14.36, 15.92, -40.22, 23.6] : [2.004, 1.065, 9.706, 11.75, -27.52, 15.04]);
}
function W(c, n) {
  return i(n, c === "H" ? [19.56, 24.06, 12.12, 9.336, 1.532, -4.396] : c === "M" ? [9.751, 15.53, 4.719, 1.369, 1.206, -1.164] : [2.347, 9.074, 8.424, -1.338, -1.873, 1.144]);
}
function q(c, n) {
  return i(n, c === "H" ? [20.15, 16.55, 5.415, 10.77, 3.257, -4.502] : c === "M" ? [10.28, 12.71, 6.174, 1.928, 0.6923, -0.4673] : [2.523, 6.892, 5.702, 2.407, 0.2185, -0.8722]);
}
function E(c, n) {
  return i(n, c === "H" || c === "M" || c === "L" ? [3.417, -26.82, 71.15, -76.22, 38.52, -6.904] : []);
}
function z(c, n) {
  return i(n, c === "H" ? [110.7, 60.66, 2.378, -2.664] : c === "M" ? [90.47, 60.41, -0.1123, -4.746] : [58.19, 40.53, 2.884, -1.443, 0.1195]);
}
function J(c, n) {
  return i(n, c === "H" ? [20, 38.64, -62.82, 193.6, -162.7, 41.22] : c === "M" ? [6.994, 23.47, -52.3, 167.3, -143.6, 37.64] : [1.998, -0.7488, 13.8, -0.7917, -1.981]);
}
function Q(c, n) {
  return i(n, c === "H" ? [27.61, 25.19, 8.557, 1.65, -2.203] : c === "M" ? [18.47, 20.77, 6.617, -1.13, -2.286] : [8.833, 14.84, 3.129, 0.1451, 2.438, -1.279]);
}
function X(c, n) {
  return i(n, c === "H" ? [18.7, 20.17, 10.3, 4.694, 1.331, -2.61] : c === "M" ? [10.39, 14.78, 5.488, 4.001, 3.23, -2.387] : [4.002, 10.66, 6.332, -0.5226, -0.1923]);
}
function Y(c, n) {
  return i(n, c === "H" ? [19.73, 32.21, 25.87, -2.871, -10.55, 1.496, 0.7393] : c === "M" ? [11.38, 18.55, 18.38, 1.628, -7.596, 0.5841, 0.5946] : [5.144, 12.95, 11.95, -0.833, -2.995, 1.325, -0.2113]);
}
function Z(c, n) {
  return i(n, c === "H" ? [34, 16.84, -23.09, 41.17, -14.84] : c === "M" ? [12, 15.67, 20.59, -28.33, 21, -5.508] : [1.995, 11.9, -12.83, 16.74, -5.361]);
}
function w(c, n) {
  return i(n, c === "H" ? [16.77, 10.67, 5.758, 12.9, -0.0633, -5.659, 1.48] : c === "M" ? [8.512, 5.106, 1.63, 3.469, 1.028, -1.211, 0.1938] : []);
}
function T(c, n) {
  return i(n, c === "H" ? [3.673, 3.349, 2.598, -1.233, 2.754, 2.434, -1.485] : c === "M" ? [1.12, 0.9769, 0.93, -0.5955, 1.041, 1.111, -0.614] : [-0.0386, -0.0736, 0.834, 1.63, -0.0287, -0.639, 0.1515]);
}
function D(c, n) {
  let o;
  const t = c.filter((l) => l > 2);
  if (t.length <= 1)
    o = t.reduce((l, a) => (l += a, l), 0), n && (console.log("If none or only one individual deduct value is greater"), console.log("than two, the total value is used in place of the maximum CD"), console.log(`Max CDV: ${o}`));
  else {
    const l = c.sort((r, e) => e - r), a = l[0], u = 1 + 9 / 98 * (100 - a);
    if (n && (console.log(`Deduct values sorted in descending order: ${l}`), console.log(`Highest deduct value: ${a}`), console.log(`Allowable number of deducts including fractions: ${u}`)), u <= 10) {
      const r = y(l, u);
      n && console.log(`Reduce deduct values to the m largest including the fractional part: ${r}`);
      const e = cc(r, n);
      o = Math.max(...e), n && console.log(`Max CDV: ${o}`);
    } else
      n && console.log("Allowable number of deducts including fractions (must be less than or equal to ten)");
  }
  return o;
}
function y(c, n) {
  const o = n - Math.floor(n);
  return c.length < n ? c : c.reduce((t, l, a) => (a + 1 < n ? t.push(l) : o > 0 && t.push(h(l * o)), t), []);
}
function cc(c, n) {
  let o = c.length;
  const t = [];
  for (; o >= 1; )
    n && console.log(`vals: ${c}`), t.push(nc(c, n)), o -= 1, c.splice(o, 1, 2);
  return t;
}
function nc(c, n) {
  const o = c.reduce((l, a) => l += a, 0), t = c.reduce((l, a) => a > 2 ? l + 1 : l, 0);
  return oc(o, t, n);
}
function oc(c, n, o) {
  const l = i(c, {
    7: [-9.482, 0.6045, 3563e-7, -5448e-9],
    6: [-8.165, 0.5724, 4266e-7, -4254e-9],
    5: [-7.932, 0.6091, 3464e-7, -4265e-9],
    4: [-6.78, 0.6301, 7376e-7, -6357e-9],
    3: [-5.015, 0.7546, -43e-5, -3075e-9],
    2: [-1.668, 0.7992, -3013e-7, -5214e-9],
    1: [1651e-18, 1, -4249e-21, 1149e-22]
  }[n >= 7 ? 7 : n]);
  return o && (console.log(`totalDV: ${c}`), console.log(`q: ${n}`), console.log(`CDV: ${l}`)), l;
}
export {
  O as E,
  H as a,
  L as b,
  g as c
};
