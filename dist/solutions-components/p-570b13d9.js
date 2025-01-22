/*!
 * Copyright 2022 Esri
 * Licensed under the Apache License, Version 2.0
 * http://www.apache.org/licenses/LICENSE-2.0
 */
import"./p-4f236b5d.js";import{d as n,g as t,_ as e,r,u as o,b as i}from"./p-0668e30d.js";
/** @license
 * Copyright 2024 Esri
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
function u(o){return function(o){return n(o).then((function(n){var i=t(o)+"/content/users/"+n+"/items/"+o.id+"/addResources";return o.params=e({file:o.resource,fileName:o.name,resourcesPrefix:o.prefix,text:o.content,access:o.private?"private":"inherit"},o.params),r(i,o)}))}(o)}function s(o){return function(o){return n(o).then((function(n){var i=t(o)+"/content/users/"+n+"/items/"+o.id+"/removeResources";return o.params=e(e({},o.params),{resource:o.resource}),void 0!==o.deleteAll&&(o.params.deleteAll=o.deleteAll),r(i,o)}))}(o)}function c(n){return o(n)}function a(n){return i(n)}
/** @license
 * Copyright 2018 Esri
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
 */function f(n){return new Promise((t=>{p(n).then((n=>{try{t(JSON.parse(n))}catch(n){t(null)}}),(()=>t(null)))}))}function l(n,t,e){return new File([n],t||"",{type:e??n.type})}function p(n){return new Promise((t=>{const e=new FileReader;e.onload=function(n){t(n.target.result||"")},e.readAsText(n)}))}function m(n){return n?n.endsWith("/")?n:n+"/":n}function w(n,t){return t.split(".").reduce((function(n,t){return n?n[t]:void 0}),n)}function d(n,t,e){const r=t.split(".").reduce((function(n,t){return n?n[t]:void 0}),n);return void 0===r?e:r}function P(n,t,e){const r=t.split(".");r.reduce(((n,t,o)=>o===r.length-1?(n[t]=e,e):(n[t]||(n[t]={}),n[t])),n)}function v(n,t,e){if(w(n,t)){const r=t.split(".");r.reduce(((n,t,o)=>o===r.length-1?(n[t]=e,e):n[t]),n)}}
/** @license
 * Copyright 2018 Esri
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
 */function h(n,t,e={}){return n?function(n,t){return r(n,t)}(n,{authentication:t,rawResponse:!0,...e}).then((n=>n.blob())):Promise.reject("Url must be provided")}
/** @license
 * Copyright 2018 Esri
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
 */const b="PK";function j(n,t,e=[]){return new Promise(((r,o)=>{h(n,t).then((n=>{R(n).then((n=>{"application/json"===n.type?f(n).then((t=>{if(t?.error){const n=t.error.code;void 0!==n&&e.indexOf(n)>=0?r(null):o(t)}else r(n)})):r(n)}),o)}),o)}))}function x(n,t){return new Promise((e=>{(function(n,t){return new Promise((e=>{const r=function(n,t){return`${function(n){return w(n,"portal")||"https://www.arcgis.com/sharing/rest"}(t)}/content/items/${n}/data`}(n,t);j(r,t,[400,500]).then((n=>e(R(n))),(()=>e(null)))}))})(n,t).then((n=>e(f(n))),(()=>e(null)))}))}function y(n,t){return h(n,t,{httpMethod:"GET"}).then((n=>R(n))).then((n=>"application/json"===n.type?f(n):Promise.resolve(null)))}function g(n,t,e){return new Promise((r=>{(function(n,t,e,r=[],o){return new Promise(((i,u)=>{j(n,e,r).then((n=>i(n?l(n,t,o):null)),u)}))})(n,t,e,[500]).then(r,(()=>r(null)))}))}function R(n){return new Promise(((t,e)=>{n&&n.size>0&&(n.type.startsWith("text/plain")||n.type.startsWith("application/json"))?p(n).then((e=>{try{JSON.parse(e),t(new Blob([n],{type:"application/json"}))}catch(r){e.length>4&&e.substr(0,4)===b?t(new Blob([n],{type:"application/zip"})):e.startsWith("<")?t(new Blob([n],{type:"text/xml"})):t(n)}}),e):n?t(n):e()}))}export{w as a,d as b,l as c,u as d,m as e,s as f,y as g,g as h,x as i,v as j,c as r,P as s,a as u}