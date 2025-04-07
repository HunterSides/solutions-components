/*! All material copyright Esri, All Rights Reserved, unless otherwise specified.
See https://js.arcgis.com/6.0/esri/copyright.txt for details.
v6.0.0 */
import{a as n}from"./2HUMTOQY.js";import{d as s,e as l,m as t,n as a,s as o}from"./RZABVNS7.js";import"./OZLJJNY3.js";var r=s`/** @license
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
 */:host{display:block}.delete-modal{position:fixed}`,i=class extends a{constructor(){super(...arguments),this.ids=[],this.open=!1,this._isDeleting=!1,this._translations=n({name:"delete-dialog"}),this.editsComplete=t(),this.deleteDialogClose=t()}static{this.properties={ids:0,layer:0,locale:1,open:5,_isDeleting:16,_translations:16}}static{this.styles=r}async localeWatchHandler(){this.el.lang=this.locale}async load(){}render(){let e=this.ids?.length===1?this._translations?.confirmSingle:this._translations?.confirmMultiple;return l`<calcite-dialog .heading=${this._translations?.deleteFeature} kind=danger modal @calciteDialogClose=${()=>this._close()} .open=${this.open} width=s><div>${e}</div><calcite-button appearance=outline kind=danger @click=${()=>this._close()} slot=footer-end width=full>${this._translations?.cancel}</calcite-button><calcite-button kind=danger .loading=${this._isDeleting} @click=${()=>void this._deleteFeatures()} slot=footer-end width=full>${this._translations?.delete}</calcite-button></calcite-dialog>`}async _deleteFeatures(){this._isDeleting=!0;let e=this.ids.map(c=>({objectId:c}));await this.layer.applyEdits({deleteFeatures:e}),this._isDeleting=!1,this._close(),this.editsComplete.emit("delete")}_close(){this.open=!1,this.deleteDialogClose.emit()}willUpdate(e){e.has("locale")&&this.localeWatchHandler()}};o("delete-dialog",i);export{i as DeleteDialog};
