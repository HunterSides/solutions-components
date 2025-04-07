/*! All material copyright Esri, All Rights Reserved, unless otherwise specified.
See https://js.arcgis.com/6.0/esri/copyright.txt for details.
v6.0.0 */
import{a as c}from"./2HUMTOQY.js";import{d as s,e as i,g as l,m as r,n,s as o}from"./RZABVNS7.js";import"./OZLJJNY3.js";var h=s`/** @license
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
 */:host{@apply block;}.container-border{@apply overflow-y-hidden;}.org-var-header{@apply my-4 mx-0;}.icon-text{@apply truncate;}`,a=class extends n{constructor(){super(...arguments),this.value="",this._solutionVariables=[],this._translations=c({name:"solution-variables"}),this.solutionVariableSelected=r()}static{this.properties={value:3,locale:1,_solutionVariables:16,_translations:16}}static{this.styles=h}willUpdate(t){t.has("locale")&&this.localeWatchHandler(),t.has("value")&&(this.hasUpdated||this.value!=="")&&this.valueWatchHandler()}async localeWatchHandler(){this.el.lang=this.locale}valueWatchHandler(){this._solutionVariables=JSON.parse(this.value)}load(){}render(){return i`<div><h4 class="org-var-header">${this._translations.solVariables}</h4></div><div class="container-border"><calcite-tree id=variable-label>${this._renderHierarchy(this._solutionVariables)}</calcite-tree></div>`}_renderHierarchy(t){return t.map(e=>e.dependencies&&e.dependencies.length>0?i`<calcite-tree-item @click=${this._toggleExpand}><solution-item-icon .type=${e.type}></solution-item-icon><span class="icon-text" title=${e.title??l}>${e.title}</span><calcite-tree slot=children>${this._renderHierarchy(e.dependencies)}</calcite-tree></calcite-tree-item>`:i`<calcite-tree-item @click=${()=>this._treeItemSelected(e.id,e.value)}>${e.title}</calcite-tree-item>`)}_treeItemSelected(t,e){this.solutionVariableSelected.emit({itemId:t,value:e})}_toggleExpand(t=void 0){let e=t?.target?.closest("calcite-tree-item");e&&(e.expanded=!e.expanded)}};o("solution-variables",a);export{a as SolutionVariables};
