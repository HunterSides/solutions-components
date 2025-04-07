/*! All material copyright Esri, All Rights Reserved, unless otherwise specified.
See https://js.arcgis.com/6.0/esri/copyright.txt for details.
v6.0.0 */
import{a as r,b as d}from"./UGZDTEON.js";import{b as o}from"./2KZ4TP3Z.js";import{d as t,e as s,n,s as a}from"./RZABVNS7.js";import"./OZLJJNY3.js";var h=t`/**
 * @license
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
 */:host{display:block}`,i=class extends n{constructor(){super(...arguments),this._legendElement=r()}static{this.properties={mapView:0,legendWidget:0}}async mapViewWatchHandler(){await this.mapView.when(()=>{this._initLegend(this.mapView)})}async load(){return this._initModules()}render(){return s`<div ${d(this._legendElement)}></div>`}async loaded(){this.mapView&&await this.mapViewWatchHandler()}async _initModules(){let[e]=await o(["esri/widgets/Legend"]);this.Legend=e}_initLegend(e){e&&this.Legend&&(this.legendWidget?this.legendWidget.view=e:this.legendWidget=new this.Legend({container:this._legendElement.value,respectLayerDefinitionExpression:!0,view:e}))}static{this.styles=h}willUpdate(e){e.has("mapView")&&this.mapViewWatchHandler()}};a("map-legend",i);export{i as MapLegend};
