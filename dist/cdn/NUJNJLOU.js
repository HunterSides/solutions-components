/*! All material copyright Esri, All Rights Reserved, unless otherwise specified.
See https://js.arcgis.com/6.0/esri/copyright.txt for details.
v6.0.0 */
import{a as o}from"./2HUMTOQY.js";import{d as r,e as i,m as s,n as l,s as n}from"./RZABVNS7.js";import"./OZLJJNY3.js";var c=r`/** @license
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
 */:host{@apply block;}.container-border{@apply overflow-y-auto;}.org-var-header{@apply mx-0 mt-0 mb-4;}`,t=class extends l{constructor(){super(...arguments),this.value="",this._organizationVariables=[],this._translations=o({name:"solution-organization-variables"}),this.organizationVariableSelected=s()}static{this.properties={locale:1,value:3,_organizationVariables:16,_translations:16}}static{this.styles=c}willUpdate(e){e.has("locale")&&this.localeWatchHandler(),e.has("value")&&(this.hasUpdated||this.value!=="")&&this.valueWatchHandler()}async localeWatchHandler(){this.el.lang=this.locale}valueWatchHandler(){this._organizationVariables=JSON.parse(this.value)}load(){}render(){return i`<div><h4 class="org-var-header">${this._translations.orgVariables}</h4></div><div class="container-border"><calcite-tree id=variable-label>${this._renderHierarchy(this._organizationVariables)}</calcite-tree></div>`}_renderHierarchy(e){return e.map(a=>i`<calcite-tree-item @click=${()=>this._treeItemSelected(a.id,a.value)}>${a.title}</calcite-tree-item>`)}_treeItemSelected(e,a){this.organizationVariableSelected.emit({itemId:e,value:a})}};n("solution-organization-variables",t);export{t as SolutionOrganizationVariables};
