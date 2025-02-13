/*!
 * Copyright 2022 Esri
 * Licensed under the Apache License, Version 2.0
 * http://www.apache.org/licenses/LICENSE-2.0
 */
import{c as r}from"./p-d4056c1c.js";import{a as n}from"./p-934e8935.js";var t={exports:{}};!function(r){var n={Promise:"undefined"!=typeof window?window.Promise:void 0},t="4.25",e="next";function o(r){if(r.toLowerCase()===e)return e;var n=r&&r.match(/^(\d)\.(\d+)/);return n&&{major:parseInt(n[1],10),minor:parseInt(n[2],10)}}function a(r){return void 0===r&&(r=t),"https://js.arcgis.com/".concat(r,"/")}function i(r){return!r||o(r)?function(r){void 0===r&&(r=t);var n=a(r),i=o(r);if(i!==e&&3===i.major){var c=i.minor<=10?"js/":"";return"".concat(n).concat(c,"esri/css/esri.css")}return"".concat(n,"esri/themes/light/main.css")}(r):r}function c(r,n){var t=i(r),e=function(r){return document.querySelector('link[href*="'.concat(r,'"]'))}(t);return e||function(r,n){if(n){var t=document.querySelector(n);t.parentNode.insertBefore(r,t)}else document.head.appendChild(r)}(e=function(r){var n=document.createElement("link");return n.rel="stylesheet",n.href=r,n}(t),n),e}var s={};function u(r,n,t){var e;t&&(e=function(r,n){var t=function(e){n(e.error||new Error("There was an error attempting to load ".concat(r.src))),r.removeEventListener("error",t,!1)};return r.addEventListener("error",t,!1),t}(r,t));var o=function(){n(r),r.removeEventListener("load",o,!1),e&&r.removeEventListener("error",e,!1)};r.addEventListener("load",o,!1)}function f(){return document.querySelector("script[data-esri-loader]")}function d(){var r=window.require;return r&&r.on}function l(r){void 0===r&&(r={});var t={};[s,r].forEach((function(r){for(var n in r)Object.prototype.hasOwnProperty.call(r,n)&&(t[n]=r[n])}));var e=t.version,o=t.url||a(e);return new n.Promise((function(r,n){var a=f();if(a){var i=a.getAttribute("src");i!==o?n(new Error("The ArcGIS API for JavaScript is already loaded (".concat(i,")."))):d()?r(a):u(a,r,n)}else if(d())n(new Error("The ArcGIS API for JavaScript is already loaded."));else{var s=t.css;s&&c(!0===s?e:s,t.insertCssBefore),u(a=function(r){var n=document.createElement("script");return n.type="text/javascript",n.src=r,n.setAttribute("data-esri-loader","loading"),n}(o),(function(){a.setAttribute("data-esri-loader","loaded"),r(a)}),n),document.body.appendChild(a)}}))}function v(r){return new n.Promise((function(n,t){var e=window.require.on("error",t);window.require(r,(function(){for(var r=[],t=0;t<arguments.length;t++)r[t]=arguments[t];e.remove(),n(r)}))}))}r.utils=n,r.loadModules=function(r,n){if(void 0===n&&(n={}),d())return v(r);var t=f(),e=t&&t.getAttribute("src");return!n.url&&e&&(n.url=e),l(n).then((function(){return v(r)}))},r.getScript=f,r.isLoaded=d,r.loadScript=l,r.setDefaultOptions=function(r){void 0===r&&(r={}),s=r},r.loadCss=c,Object.defineProperty(r,"__esModule",{value:!0})}(t.exports);
/** @license
 * Copyright 2022 Esri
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
const e=async(r,n)=>(await t.exports.loadModules(r,n)).map((r=>r.__esModule&&r.default?r.default:r)),o=new Map([["ar","ar"],["bg","bg"],["bs","bs"],["ca","ca"],["cs","cs"],["da","da"],["de","de"],["el","el"],["en","en"],["es","es"],["et","et"],["fi","fi"],["fr","fr"],["he","he"],["hr","hr"],["hu","hu"],["id","id"],["it","it"],["ja","ja"],["ko","ko"],["lt","lt"],["lv","lv"],["nb","nb"],["nl","nl"],["pl","pl"],["pt-br","pt-BR"],["pt-pt","pt-PT"],["ro","ro"],["ru","ru"],["sk","sk"],["sl","sl"],["sr","sr"],["sv","sv"],["th","th"],["tr","tr"],["uk","uk"],["vi","vi"],["zh-cn","zh-CN"],["zh-hk","zh-HK"],["zh-tw","zh-TW"]]);async function a(r,n){const{api:t=4,type:o="decimal",places:a=2}=n||{};if(4===t){const[n]=await e(["esri/intl"]),t=n.convertNumberFormatToIntlOptions({places:a,type:o,digitSeparator:!0});return n.formatNumber(r,t)}const[i]=await e(["dojo/number"]);return i.format(r,{type:o,places:a})}
/** @license
 * Copyright 2022 Esri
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
 */function i(r){const n=r.closest("[lang]")??r.shadowRoot?.ownerDocument?.documentElement,t=(n?.lang||navigator?.language||"en").toLowerCase();return o.has(t)?o.get(t):o.has(t.slice(0,2))?o.get(t.slice(0,2)):"en"}function c(r,t){return new Promise(((e,o)=>{fetch(n(`assets/t9n/${r}/resources_${t}.json`)).then((r=>{r.ok?e(r.json()):o()}),(()=>o()))}))}async function s(r){const n=r.tagName.toLowerCase(),t=i(r);let e;try{e=await c(n,t)}catch(r){console.warn(`no locale for ${n} (${t}) loading default locale en.`),e=await c(n,"en")}return[e,t]}export{i as a,t as e,a as f,s as g,e as l}