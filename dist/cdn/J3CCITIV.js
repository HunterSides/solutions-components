/*! All material copyright Esri, All Rights Reserved, unless otherwise specified.
See https://js.arcgis.com/6.0/esri/copyright.txt for details.
v6.0.0 */
import{a as h,b as d}from"./UGZDTEON.js";import{b as c}from"./2KZ4TP3Z.js";import{d as r,e as o,m as s,n as a,s as n}from"./RZABVNS7.js";import"./OZLJJNY3.js";var m=r`/** @license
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
 */:host{display:block}`,l=class extends a{constructor(){super(...arguments),this._floorFilterElement=h(),this.facilityChanged=s(),this.levelChanged=s(),this.siteChanged=s()}static{this.properties={enabled:5,floorFilterWidget:0,mapView:0}}async mapViewWatchHandler(){await this._initFloorFilter(this.mapView)}async enabledWatchHandler(){this.enabled?await this._initFloorFilter(this.mapView):this.enabled||this._destroyWidget()}load(){this._initModules()}render(){return o`<div ${d(this._floorFilterElement)}></div>`}async loaded(){this.mapView&&!this.floorFilterWidget&&await this._initFloorFilter(this.mapView)}async _initModules(){let[e,i]=await c(["esri/widgets/FloorFilter","esri/core/reactiveUtils"]);this.FloorFilter=e,this.reactiveUtils=i}_destroyWidget(){this.floorFilterWidget&&(this.floorFilterWidget.destroy(),this.floorFilterWidget=void 0),this._floorFilterElement.value&&this._floorFilterElement.value.remove()}_initContainer(){this._destroyWidget(),this._floorFilterElement&&(this._floorFilterElement.value=document.createElement("div"))}async _initFloorFilter(e){let i=e?.map;i&&await i.when(()=>{e&&this.enabled&&this.FloorFilter&&i?.floorInfo&&(this._initContainer(),this.floorFilterWidget=new this.FloorFilter({container:this._floorFilterElement.value,view:e}),this._facilityHandle?.remove(),this._facilityHandle=this.reactiveUtils.watch(()=>this.floorFilterWidget?.facility,t=>{t&&this.facilityChanged.emit(t)}),this._levelHandle?.remove(),this._levelHandle=this.reactiveUtils.watch(()=>this.floorFilterWidget?.level,t=>{t&&this.levelChanged.emit(t)}),this._siteHandle?.remove(),this._siteHandle=this.reactiveUtils.watch(()=>this.floorFilterWidget?.site,t=>{t&&this.siteChanged.emit(t)}))})}static{this.styles=m}willUpdate(e){e.has("mapView")&&this.mapViewWatchHandler(),e.has("enabled")&&this.enabledWatchHandler()}};n("floor-filter",l);export{l as FloorFilter};
