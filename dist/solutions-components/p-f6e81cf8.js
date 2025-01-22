/*!
 * Copyright 2022 Esri
 * Licensed under the Apache License, Version 2.0
 * http://www.apache.org/licenses/LICENSE-2.0
 */
import{C as e}from"./p-80cb7c73.js";import"./p-4f236b5d.js";import{a as t,b as n}from"./p-570b13d9.js";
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
function i(n){return n.reduce(((n,i)=>{const r=i.item.title||i.item.name;if("Feature Service"===i.type&&i.item.typeKeywords.indexOf("View Service")<0&&n.indexOf(r)<0){const o=t(i,"properties.service.spatialReference.wkid");n.push({id:i.itemId,name:r,enabled:o.toString().startsWith(e),wkid:o})}return n}),[])}function r(e){const t=function(e){const t=[];function n(t,r,o=[]){const s=function(e,t){const n=e.findIndex((e=>t===e.itemId));return n>=0?e[n]:null}(e,t);if(s){const e={id:t,dependencies:[]};o.indexOf(t)<0&&(o.push(t),s.dependencies.forEach((t=>{const r=i.indexOf(t);r>=0&&i.splice(r,1),n(t,e.dependencies,o)}))),r.push(e)}}let i=function(e){const t=e.map((e=>e.itemId));return e.forEach((e=>{(e.dependencies||[]).forEach((e=>{const n=t.indexOf(e);n>=0&&t.splice(n,1)}))})),t}(e);const r=e.filter((e=>i.indexOf(e.itemId)<0)).sort(((e,t)=>t.dependencies.length-e.dependencies.length));i=i.concat(r.map((e=>e.itemId)));let o=i.shift();for(;void 0!==o;)n(o,t),o=i.shift();return t}(e),n=t.reduce(((e,t)=>(e.push(t.id),e)),[]);return e.reduce(((i,r)=>{if(n.indexOf(r.itemId)>-1){const n=t.filter((e=>e.id===r.itemId));i.push(c(r,e,n[0].dependencies))}return i}),[])}function o(e){return[{id:"",title:e.geocodeUrl,value:"{{organization.helperServices.geocode:getDefaultLocatorURL}}"},{id:"",title:e.geometryUrl,value:"{{organization.helperServices.geometry.url}}"},{id:"",title:e.portalBaseUrl,value:"{{portalBaseUrl}}"},{id:"",title:e.routeUrl,value:"{{organization.helperServices.route.url}}"},{id:"",title:e.solutionItemExtent,value:"{{solutionItemExtent}}"}]}function s(e,t){const n=[];return e.forEach((e=>{const i={id:e.itemId,title:e.item.title||e.item.name,type:e.type,value:void 0,dependencies:[{id:e.itemId,title:t.itemId,value:`{{${e.itemId}.itemId}}`}]};e.item.url&&i.dependencies.push({id:e.itemId,title:t.url,value:`{{${e.itemId}.url}}`}),"Feature Service"===e.type&&(i.dependencies.push({id:e.itemId,title:t.solutionExtent,value:`{{${e.itemId}.solutionExtent}}`}),a(e.properties.layers||[],i,e,t),a(e.properties.tables||[],i,e,t)),n.push(i)})),n}function u(e,i){const r={};e.forEach((e=>{r[e.id]=e.enabled}));const o=t(i,"params.wkid.default"),s=n(i,"params.wkid.attributes.required",!1);return o?{enabled:s,default:o,services:r}:{enabled:s,services:r}}function a(e,t,n,i){e.forEach((e=>{const r=e.name&&e.name.indexOf("||")>-1?e.name.split("||")[1].replace("}}","").trim():e.name;t.dependencies.push({id:n.itemId,title:`${r} (${i.id})`,value:`{{${n.itemId}.layer${e.id}.id}}`}),t.dependencies.push({id:n.itemId,title:`${r} (${i.name})`,value:`{{${n.itemId}.layer${e.id}.name||${r}}}`})}))}function c(e,t,n){return{id:e.itemId||"",title:e.item.title||"",dependencies:l(n,t),type:e.item.type||"",typeKeywords:e.item.typeKeywords||[]}}function l(e,t){const n=[],i=e.reduce(((e,t)=>(e.push(t.id),n.push(t),e)),[]);return t.reduce(((e,r)=>{const o=i.indexOf(r.itemId);return o>-1&&e.push(c(r,t,n[o].dependencies)),e}),[])}export{o as a,r as b,i as c,u as d,s as g}