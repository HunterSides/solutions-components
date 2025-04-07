/*! All material copyright Esri, All Rights Reserved, unless otherwise specified.
See https://js.arcgis.com/6.0/esri/copyright.txt for details.
v6.0.0 */
import{a as r,b as c}from"./UGZDTEON.js";import{b as h}from"./2KZ4TP3Z.js";import{d as i,e as s,m as a,n,s as l}from"./RZABVNS7.js";import"./OZLJJNY3.js";var d=i`/** @license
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
 */:host{display:block}`,t=class extends n{constructor(){super(...arguments),this._fullscreenElement=r(),this.fullscreenStateChange=a()}static{this.properties={mapView:0,fullscreenWidget:0}}async mapViewWatchHandler(){await this.mapView.when(async()=>{await this._initFullscreenWidget()})}async load(){await this._initModules()}render(){return s`<div class="fullscreen-widget" ${c(this._fullscreenElement)}></div>`}async updated(){this.hasUpdated||await this._initFullscreenWidget()}async loaded(){await this._initFullscreenWidget()}async _initModules(){let[e,o]=await h(["esri/widgets/Fullscreen","esri/core/reactiveUtils"]);this.Fullscreen=e,this.reactiveUtils=o}async _initFullscreenWidget(){this.mapView&&this._fullscreenElement.value&&!this.fullscreenWidget?(this.fullscreenWidget=new this.Fullscreen({view:this.mapView}),await this.fullscreenWidget.when(()=>{this._fullscreenStateChangeHandle&&this._fullscreenStateChangeHandle.remove(),this._fullscreenStateChangeHandle=this.reactiveUtils.watch(()=>this.fullscreenWidget.viewModel.state,e=>this.fullscreenStateChange.emit(e))})):this.fullscreenWidget&&(this.fullscreenWidget.view=this.mapView)}static{this.styles=d}willUpdate(e){e.has("mapView")&&this.mapViewWatchHandler()}};l("map-fullscreen",t);export{t as MapFullscreen};
