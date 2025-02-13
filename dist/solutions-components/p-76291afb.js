/*!
 * Copyright 2022 Esri
 * Licensed under the Apache License, Version 2.0
 * http://www.apache.org/licenses/LICENSE-2.0
 */
import{c as e}from"./p-c6e42ad1.js";import{d as t,C as s}from"./p-80cb7c73.js";import{E as i,J as a,S as r}from"./p-4f236b5d.js";import{r as n,c as o,d as c,e as u,f as l,u as f,h,i as m,b as p,s as d,a as _,j as S}from"./p-570b13d9.js";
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
 */
/** @license
 * Copyright 2021 Esri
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
function b(e,t,s){return{...e,fetchedFromSource:t,copiedToDestination:s}}
/** @license
 * Copyright 2020 Esri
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
 */function I(e,t=0){const s=e.split("/");let a=s.pop(),r="";const n=s.shift();let o=i.Resource;if(n)if(n.endsWith("_info_thumbnail"))o=i.Thumbnail;else if(n.endsWith("_info_metadata"))o=i.Metadata,a="metadata.xml";else if(n.endsWith("_info_data"))o=i.Data;else if(n.endsWith("_info_dataz"))a=a.replace(/\.zip$/,""),o=i.Data;else if(t<1){const e=n.indexOf("_");e>0&&(r=n.substr(e+1))}else r=s.join("/");return{type:o,folder:r,filename:a}}
/** @license
 * Copyright 2021 Esri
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
/** @license
 * Copyright 2021 Esri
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
function g(e,t,s,i=40){return new Promise((a=>{const r=[],n=[];if(e.length>0){const t=49999e3;let s=0,a=w(s);n.push(a);let o=0;e.forEach((e=>{(a.filelist.length>=i||o+e.file.size>=t)&&(s++,a=w(s),n.push(a),o=0),r.push(function(e,t){return e.folder?t.zip.folder(e.folder).file(e.filename,e.file,{binary:!0}):t.zip.file(e.filename,e.file,{binary:!0}),t.filelist.push(e),b(e,!0)}
/** @license
 * Copyright 2021 Esri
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
 */(e,a)),o+=e.file.size}))}r.length>0?Promise.all(r).then((e=>{e=e.filter((e=>!(e.fetchedFromSource&&void 0===e.copiedToDestination))),function(e,t,s){return new Promise((i=>{const a=e.filter((e=>Object.keys(e.zip.files).length>0));a.length>0?v(a,t,s).then((e=>{i(e)})):i([])}))}(n,t,s).then((t=>{a(e.concat(t))}))})):a([])}))}function w(e){return{filename:`resources${e}.zip`,zip:new a,filelist:[]}}function v(e,t,s){return new Promise((i=>{let a=[];const r=e.pop();let n=Promise.resolve([]);e.length>0&&(n=v(e,t,s)),n.then((e=>(a=e,new Promise((e=>{setTimeout((()=>e()),1e3)}))))).then((()=>function(e,t,s){return new Promise((i=>{e.zip.generateAsync({type:"blob"}).then((t=>o(t,e.filename,"application/zip"))).then((e=>c({id:t,resource:e,authentication:s,params:{archive:!0}}))).then((()=>i(b(e,!0,!0))),(()=>i(b(e,!0,!1))))}))}(r,t,s))).then((e=>{e.filelist.forEach((t=>{a.push(b(t,!0,e.copiedToDestination))})),i(a)}))}))}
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
 */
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
const y={solutionItemId:"",defaultWkid:void 0,solutionData:{metadata:{},templates:[]},templateEdits:{},featureServices:[],spatialReferenceInfo:{enabled:!1,services:{}}},P=class{static _instance;_store;_hasChanges=!1;_authentication;static get Store(){return this._instance||(this._instance=new this)}constructor(){this._store=e({...y})}getItemInfo(e){let t;return this._store.get("solutionData").templates.some((s=>e==s.itemId&&(t=s,!0))),t}getStoreInfo(e){return this._store.get(e)}async loadSolution(e,t){this._authentication=t;const s=await m(e,t);if(s){const i=p(s,"params.wkid.default","");await this._prepareSolutionItemsForEditing(e,s.templates,t);const a=this._getFeatureServices(s.templates),r=this._getSpatialReferenceInfo(a,i);this._store.set("solutionItemId",e),this._store.set("defaultWkid",i),this._store.set("solutionData",s),this._store.set("featureServices",a),this._store.set("spatialReferenceInfo",r)}this._flagStoreHasChanges(!1)}replaceItemThumbnail(e){e.resourceFilePaths.forEach((e=>{e.type===i.Thumbnail&&(e.updateType===t.None?e.updateType=t.Remove:e.updateType!==t.Add&&e.updateType!==t.Update||(e.updateType=t.Obsolete))})),e.resourceFilePaths=e.resourceFilePaths.filter((e=>e.updateType!=t.Obsolete)),e.resourceFilePaths.push({blob:e.thumbnail,filename:e.thumbnail.name,type:i.Thumbnail,updateType:t.Add}),this.setItemInfo(e)}async saveSolution(){const e=this._store.get("solutionItemId"),t=this._store.get("solutionData"),s=this._store.get("spatialReferenceInfo"),i=this._store.get("featureServices");if(await this._prepareSolutionItemsForStorage(e,t.templates,this._authentication),this._updateFSSpatialReferenceInfoInTemplates(i,t.templates),s.enabled){const e={label:"Spatial Reference",valueType:"spatialReference",attributes:{required:!0}};s.default&&(e.default=s.default),d(t,"params.wkid",e)}else d(t,"params.wkid",{});const a={id:e,text:t};await function(e,t){return new Promise(((s,i)=>{n({item:e,folderId:undefined,authentication:t,params:{}}).then((e=>e.success?s(e):i(e)),(e=>i(e)))}))}(a,this._authentication)}setItemInfo(e){const t=this._store.get("solutionData");t.templates.some((s=>e.itemId==s.itemId&&(s=e,this._store.set("solutionData",t),this._flagStoreHasChanges(!0),!0)))}setStoreInfo(e,t){this._store.set(e,t),this._flagStoreHasChanges(!0)}_testAccess(e,t,s,i){switch(e){case"_emptyTheStore":this._emptyTheStore();break;case"_getFeatureServices":return this._getFeatureServices(t);case"_getItemsSharedWithThisGroup":return this._getItemsSharedWithThisGroup(t,s);case"_getResourceFilePaths":return this._getResourceFilePaths(t,s,i);case"_getResourceStorageName":return this._getResourceStorageName(t,s);case"_getSpatialReferenceInfo":return this._getSpatialReferenceInfo(t,s);case"_prepareSolutionItemsForEditing":return this._prepareSolutionItemsForEditing(t,s,i);case"_prepareSolutionItemsForStorage":return this._prepareSolutionItemsForStorage(t,s,i);case"_splitFilename":return this._splitFilename(t);case"_updateFSSpatialReferenceInfoInTemplates":return this._updateFSSpatialReferenceInfoInTemplates(t,s)}return null}_emptyTheStore(){this._store.set("solutionItemId",y.solutionItemId),this._store.set("defaultWkid",y.defaultWkid),this._store.set("solutionData",y.solutionData),this._store.set("templateEdits",y.templateEdits),this._store.set("featureServices",y.featureServices),this._store.set("spatialReferenceInfo",y.spatialReferenceInfo)}_flagStoreHasChanges(e){window.dispatchEvent(new CustomEvent("solutionStoreHasChanges",{detail:e,bubbles:!0,cancelable:!1,composed:!0})),this._hasChanges=e}_getCustomizableFeatureServices(e){return e.reduce(((e,t)=>("Feature Service"===t.type&&t.item.typeKeywords.indexOf("View Service")<0&&e.push(t),e)),[])}_getFeatureServices(e){return this._getCustomizableFeatureServices(e).map((e=>{const t=e.item.title||e.item.name,i=_(e,"properties.service.spatialReference.wkid");return{id:e.itemId,name:t,enabled:i.toString().startsWith(s),wkid:i}}))}_getItemsSharedWithThisGroup(e,t){return t.reduce(((t,s)=>(s.itemId!==e.itemId&&"Group"!==s.type&&t.push({id:s.itemId,title:s.item.name||s.item.title,isShared:(s.groups||[]).indexOf(e.itemId)>-1,shareItem:(s.groups||[]).indexOf(e.itemId)>-1,type:s.type,typeKeywords:s.item.typeKeywords}),t)),[])}_getResourceFilePaths(e,s,i){return function(e,t,s=[],i=0){return s.map((s=>{return{url:(a=e,r=t,n=s,u(a)+"content/items/"+r+"/resources/"+n),...I(s,i)};var a,r,n}))}(i,e,s.resources,r).map((e=>(e.updateType=t.None,e)))}_getResourceStorageName(e,t){let s=e;switch(t.type){case i.Data:s=`${s}_info_data`;break;case i.Info:s=`${s}_info`;break;case i.Metadata:s=`${s}_info_metadata`;break;case i.Resource:break;case i.Thumbnail:s=`${s}_info_thumbnail`}let a=t.filename;return t.type==i.Data&&a&&!function(e){const t=e.match(/\.([a-z]+)$/i);return!!t&&"|.json|.xml|.txt|.png|.pbf|.zip|.jpeg|.jpg|.gif|.bmp|.gz|.svg|.svgz|.geodatabase|".indexOf("|"+t[0]+"|")>=0}(a)&&(a+=".zip",s+="z"),s+"/"+(t.folder?t.folder+"/"+a:a)}_getSpatialReferenceInfo(e,t){const s={};e.forEach((e=>{s[e.name]=e.enabled}));const i={enabled:!1,services:s};return t&&(i.default=t),i}async _prepareSolutionItemsForEditing(e,t,s){const a=[];t.forEach((r=>{r.resourceFilePaths=this._getResourceFilePaths(e,r,s.portal),a.push(r.resourceFilePaths.length>0?function(e,t){let s,a;return t.forEach((e=>{e.type===i.Thumbnail&&(s=e.url,a=e.filename)})),s?h(s,a,e):Promise.resolve(null)}(s,r.resourceFilePaths):Promise.resolve()),r.groupDetails="Group"===r.type?this._getItemsSharedWithThisGroup(r,t):[]}));const r=await Promise.all(a);return t.forEach(((e,t)=>{e.thumbnail=r[t]?r[t]:void 0})),Promise.resolve()}async _prepareSolutionItemsForStorage(e,s,i){const a=[],r=[];return s.forEach((s=>{s.resourceFilePaths.forEach((async n=>{const o=this._getResourceStorageName(s.itemId,n);switch(n.updateType){case t.Add:const{prefix:c,suffix:u}=this._splitFilename(o);s.resources.push(o),a.push({itemId:s.itemId,file:n.blob,folder:c,filename:u});break;case t.Update:r.push(new Promise((async t=>{try{await function(e,t,s,i){const a=t.split("/"),r=a.length>1?a.slice(0,a.length-1).join("/"):void 0;return f({id:e,prefix:r,name:a[a.length-1],resource:s,authentication:i})}(e,o,n.blob,i)}catch(e){console.log("Unable to update "+o+" for item "+s.itemId+": "+JSON.stringify(e))}t()})));break;case t.Remove:r.push(new Promise((async t=>{try{await function(e,t,s){return l({id:e,resource:t,authentication:s})}(e,o,i),s.resources=s.resources.filter((e=>e!==o))}catch(e){console.log("Unable to remove "+o+" for item "+s.itemId+": "+JSON.stringify(e))}t()})))}return Promise.resolve()})),delete s.resourceFilePaths,delete s.thumbnail,delete s.groupDetails})),Promise.all(r).then((async()=>{var t,s,r;return a.length>0&&await(t=a,s=e,r=i,new Promise((e=>{g(t,s,r).then((t=>{e(t.filter((e=>e.fetchedFromSource&&e.copiedToDestination)).map((e=>e.folder+"/"+e.filename)))}))}))),Promise.resolve()}))}_updateFSSpatialReferenceInfoInTemplates(e,t){const s=this._getCustomizableFeatureServices(t);s.forEach((t=>{const s=e.find((e=>e.id===t.itemId));if(s){const e=p(t,"properties.service.spatialReference",{});e.wkid=s.wkid,s.enabled&&e.latestWkid&&delete e.latestWkid,S(t,"properties.service.spatialReference",e)}})),t.forEach((e=>{const t=s.find((t=>t.itemId===e.itemId));if(t){e.properties.service.spatialReference={...t.properties.service.spatialReference};const s=Number.parseInt(e.properties.service.spatialReference.wkid);isNaN(s)||(e.properties.service.spatialReference.wkid=s)}}))}_splitFilename(e){const t=e.split("/");return{prefix:t.length>1?t.slice(0,t.length-1).join("/"):void 0,suffix:t[t.length-1]}}}.Store;export{P as s}