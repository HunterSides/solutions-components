/*! All material copyright Esri, All Rights Reserved, unless otherwise specified.
See https://js.arcgis.com/6.0/esri/copyright.txt for details.
v6.0.0 */
var p = typeof window < "u";
const v = {
  Promise: p ? window.Promise : void 0
};
var m = "4.25", s = "next";
function h(e) {
  if (e.toLowerCase() === s)
    return s;
  var r = e && e.match(/^(\d)\.(\d+)/);
  return r && {
    major: parseInt(r[1], 10),
    minor: parseInt(r[2], 10)
  };
}
function w(e) {
  return e === void 0 && (e = m), "https://js.arcgis.com/".concat(e, "/");
}
function y(e) {
  e === void 0 && (e = m);
  var r = w(e), t = h(e);
  if (t !== s && t.major === 3) {
    var n = t.minor <= 10 ? "js/" : "";
    return "".concat(r).concat(n, "esri/css/esri.css");
  } else
    return "".concat(r, "esri/themes/light/main.css");
}
function S(e) {
  var r = document.createElement("link");
  return r.rel = "stylesheet", r.href = e, r;
}
function L(e, r) {
  if (r) {
    var t = document.querySelector(r);
    t.parentNode.insertBefore(e, t);
  } else
    document.head.appendChild(e);
}
function C(e) {
  return document.querySelector('link[href*="'.concat(e, '"]'));
}
function A(e) {
  return !e || h(e) ? y(e) : e;
}
function q(e, r) {
  var t = A(e), n = C(t);
  return n || (n = S(t), L(n, r)), n;
}
var I = {};
function P(e) {
  var r = document.createElement("script");
  return r.type = "text/javascript", r.src = e, r.setAttribute("data-esri-loader", "loading"), r;
}
function f(e, r, t) {
  var n;
  t && (n = T(e, t));
  var a = function() {
    r(e), e.removeEventListener("load", a, !1), n && e.removeEventListener("error", n, !1);
  };
  e.addEventListener("load", a, !1);
}
function T(e, r) {
  var t = function(n) {
    r(n.error || new Error("There was an error attempting to load ".concat(e.src))), e.removeEventListener("error", t, !1);
  };
  return e.addEventListener("error", t, !1), t;
}
function E() {
  return document.querySelector("script[data-esri-loader]");
}
function c() {
  var e = window.require;
  return e && e.on;
}
function U(e) {
  e === void 0 && (e = {});
  var r = {};
  [I, e].forEach(function(a) {
    for (var o in a)
      Object.prototype.hasOwnProperty.call(a, o) && (r[o] = a[o]);
  });
  var t = r.version, n = r.url || w(t);
  return new v.Promise(function(a, o) {
    var i = E();
    if (i) {
      var d = i.getAttribute("src");
      d !== n ? o(new Error("The ArcGIS API for JavaScript is already loaded (".concat(d, ")."))) : c() ? a(i) : f(i, a, o);
    } else if (c())
      o(new Error("The ArcGIS API for JavaScript is already loaded."));
    else {
      var u = r.css;
      if (u) {
        var g = u === !0;
        q(g ? t : u, r.insertCssBefore);
      }
      i = P(n), f(i, function() {
        i.setAttribute("data-esri-loader", "loaded"), a(i);
      }, o), document.body.appendChild(i);
    }
  });
}
function l(e) {
  return new v.Promise(function(r, t) {
    var n = window.require.on("error", t);
    window.require(e, function() {
      for (var a = [], o = 0; o < arguments.length; o++)
        a[o] = arguments[o];
      n.remove(), r(a);
    });
  });
}
function k(e, r) {
  if (r === void 0 && (r = {}), c())
    return l(e);
  var t = E(), n = t && t.getAttribute("src");
  return !r.url && n && (r.url = n), U(r).then(function() {
    return l(e);
  });
}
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
const M = async (e, r) => (await k(e, r)).map((n) => n.__esModule && n.default ? n.default : n);
export {
  k as a,
  M as l
};
