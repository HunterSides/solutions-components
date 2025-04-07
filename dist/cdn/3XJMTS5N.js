/*! All material copyright Esri, All Rights Reserved, unless otherwise specified.
See https://js.arcgis.com/6.0/esri/copyright.txt for details.
v6.0.0 */
import{a as n,b as m}from"./UGZDTEON.js";import{b as l}from"./2KZ4TP3Z.js";import{d as t,e as r,n as p,s as o}from"./RZABVNS7.js";import"./OZLJJNY3.js";var h=t`/** @license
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
 */.display-block{display:block}`,s=class extends p{constructor(){super(...arguments),this._basemapElement=n()}static{this.properties={mapView:0,basemapConfig:0,basemapWidget:0}}static{this.styles=h}willUpdate(e){e.has("basemapConfig")&&this.basemapConfigWatchHandler(),e.has("mapView")&&this.mapViewWatchHandler()}async basemapConfigWatchHandler(){if(this.basemapWidget?.source){let e=this.basemapWidget?.source;e.query=this.basemapConfig?.basemapGroupId?`id:${this.basemapConfig.basemapGroupId}`:null,await e.refresh()}}async mapViewWatchHandler(){await this.mapView.when(()=>{this._initBaseMapGallery(this.mapView)})}load(){this._initModules()}render(){return r`<div class="display-block" ${m(this._basemapElement)}></div>`}loaded(){this.mapView&&this.mapViewWatchHandler()}async _initModules(){let[e,a]=await l(["esri/widgets/BasemapGallery","esri/widgets/BasemapGallery/support/PortalBasemapsSource"]);this.BasemapGallery=e,this.PortalBasemapsSource=a}async _initBaseMapGallery(e){if(this.BasemapGallery){let a=new this.PortalBasemapsSource({query:this.basemapConfig?.basemapGroupId?`id:${this.basemapConfig.basemapGroupId}`:null,filterFunction:this.basemapConfig?i=>i?.portalItem?.id?!this.basemapConfig.basemapIdsToFilter.includes(i?.portalItem?.id):!0:()=>!0});await a.refresh(),this.basemapWidget?(this.basemapWidget.view=e,this.basemapWidget.source=a):this.basemapWidget=new this.BasemapGallery({container:this._basemapElement.value,view:e,source:a})}}};o("basemap-gallery",s);export{s as BasemapGallery};
