/*! All material copyright Esri, All Rights Reserved, unless otherwise specified.
See https://js.arcgis.com/6.0/esri/copyright.txt for details.
v6.0.0 */
import{a as d}from"./2HUMTOQY.js";import{d as s,e,g as l,m as a,n,s as o}from"./RZABVNS7.js";import"./OZLJJNY3.js";var c=s`/** @license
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
 */:host{display:block}.delete-modal{position:fixed}`,i=class extends n{constructor(){super(...arguments),this.buttonType="button",this.disabled=!1,this.ids=[],this._confirmDelete=!1,this._deleteEndabled=!1,this._translations=d({name:"delete-button"}),this.editsComplete=a()}static{this.properties={deleteDialog:1,buttonType:1,disabled:5,icon:1,ids:0,layer:0,locale:1,_confirmDelete:16,_deleteEndabled:16,_supportsDelete:16,_translations:16}}async idsWatchHandler(){this._setDeleteEnabled()}async layerWatchHandler(){this._setDeleteEnabled()}async localeWatchHandler(){this.el.lang=this.locale}async load(){}render(){return e`${this.buttonType==="button"?e`<calcite-button appearance=outline .disabled=${!this._deleteEndabled} id=solutions-delete kind=danger @click=${()=>this._delete()} width=full>${this._translations.deleteCount?.replace("{{n}}",this.ids?.length.toString())}</calcite-button>`:e`<calcite-action appearance=solid .disabled=${!this._deleteEndabled} id=${this.icon??l} @click=${()=>this._delete()} scale=s .text=${this._translations.delete||""}><calcite-button appearance=transparent .iconStart=${this.icon} kind=danger>${this._translations.delete}</calcite-button></calcite-action>`}${this._deleteMessage()}<calcite-tooltip placement=bottom .referenceElement=${this.buttonType==="button"?"solutions-delete":this.icon}><span>${this._translations.delete}</span></calcite-tooltip>`}loaded(){this._setDeleteEnabled()}_setDeleteEnabled(){this._supportsDelete=!!(this.layer?.editingEnabled&&this.layer?.capabilities?.operations?.supportsDelete),this._deleteEndabled=!this.disabled||this._supportsDelete&&this.ids?.length>0}_delete(){this._confirmDelete=!0}_deleteMessage(){return this.deleteDialog?this.deleteDialog:e`<delete-dialog id=solution-delete-dialog .ids=${this.ids} .layer=${this.layer} .locale=${this.locale} @deleteDialogClose=${()=>this._confirmDelete=!1} .open=${this._confirmDelete}></delete-dialog>`}static{this.styles=c}willUpdate(t){t.has("ids")&&(this.hasUpdated||this.ids?.length>0)&&this.idsWatchHandler(),t.has("layer")&&this.layerWatchHandler(),t.has("locale")&&this.localeWatchHandler()}};o("delete-button",i);export{i as DeleteButton};
