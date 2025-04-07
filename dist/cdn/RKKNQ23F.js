/*! All material copyright Esri, All Rights Reserved, unless otherwise specified.
See https://js.arcgis.com/6.0/esri/copyright.txt for details.
v6.0.0 */
import{b as n,d as l,e as s,g as c,m as o,n as d,s as h}from"./RZABVNS7.js";import"./OZLJJNY3.js";var p=l`@layer{/** @license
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
 */.icon-text{@apply truncate;}}`,a=class extends d{constructor(){super(...arguments),this.templateHierarchy=[],this.solutionItemSelected=o()}static{this.properties={selectedItemId:3,templateHierarchy:2}}static{this.styles=p}static{this.shadowRootOptions=n}willUpdate(t){t.has("templateHierarchy")&&(this.hasUpdated||this.templateHierarchy?.length>0)&&this.valueWatchHandler(this.templateHierarchy,t.get("templateHierarchy"))}valueWatchHandler(t,e){t&&t!==e&&Array.isArray(t)&&t.length>0&&this._treeItemSelected(t[0].id)}load(){this.valueWatchHandler(this.templateHierarchy,[])}render(){return s`<calcite-tree>${this.renderHierarchy(this.templateHierarchy)}</calcite-tree>`}renderHierarchy(t){return t.map(e=>{let i=!!(this.selectedItemId&&this.selectedItemId===e.id);return e.dependencies&&e.dependencies.length>0?s`<calcite-tree-item @click=${r=>this._treeItemSelected(e.id,r)} .selected=${i}><solution-item-icon .type=${e.type} .typeKeywords=${e.typeKeywords}></solution-item-icon><span class="icon-text" title=${e.title??c}>${e.title}</span><calcite-tree slot=children>${this.renderHierarchy(e.dependencies)}</calcite-tree></calcite-tree-item>`:s`<calcite-tree-item @click=${r=>this._treeItemSelected(e.id,r)} .selected=${i}><solution-item-icon .type=${e.type} .typeKeywords=${e.typeKeywords}></solution-item-icon><span class="icon-text" title=${e.title??c}>${e.title}</span></calcite-tree-item>`})}_treeItemSelected(t,e=void 0){let i=e?.target?.closest("calcite-tree-item");i&&(i.expanded=!i?.expanded),this.selectedItemId=t,this.solutionItemSelected.emit(t)}};h("solution-contents",a);export{a as SolutionContents};
