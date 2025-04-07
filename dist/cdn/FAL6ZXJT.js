/*! All material copyright Esri, All Rights Reserved, unless otherwise specified.
See https://js.arcgis.com/6.0/esri/copyright.txt for details.
v6.0.0 */
import{a as u,b as m}from"./UGZDTEON.js";import{b as g}from"./2KZ4TP3Z.js";import{d as o,e as l,n as d,s as p}from"./RZABVNS7.js";import"./OZLJJNY3.js";var f=o`/** @license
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
 */:host{display:block}.search-widget{width:100%!important;border:1px solid var(--calcite-color-border-input)}`,n=class extends d{constructor(){super(...arguments),this.popupEnabled=!1,this.resultGraphicEnabled=!1,this._searchElement=u()}static{this.properties={mapView:0,popupEnabled:5,resultGraphicEnabled:5,searchConfiguration:0,searchTerm:1,searchWidget:0}}async watchSearchConfigurationHandler(){this._initSearchWidget()}async mapViewWatchHandler(){await this.mapView.when(()=>{this._initSearchWidget()})}async load(){await this._initModules()}loaded(){return this._initSearchWidget()}render(){return l`<div class="search-widget" ${m(this._searchElement)}></div>`}async _initModules(){let[e,s]=await g(["esri/widgets/Search","esri/layers/FeatureLayer"]);this.Search=e,this.FeatureLayer=s}_initSearchWidget(){if(this.mapView&&this._searchElement.value&&!this.searchWidget){let e={view:this.mapView,container:this._searchElement.value,searchTerm:this.searchTerm};this.searchConfiguration&&(e={...this._getSearchConfig(this.searchConfiguration,this.mapView)}),this.searchWidget=new this.Search(e),this.searchWidget.popupEnabled=this.popupEnabled,this.searchWidget.resultGraphicEnabled=this.resultGraphicEnabled}else this.searchWidget&&(this.searchWidget.view=this.mapView)}_getSearchConfig(e,s){let w="includeDefaultSources",a=e.sources;return a&&a?.length>0?(e[w]=!1,a.forEach(t=>{if(t.hasOwnProperty("layer")){let i=t,r=i.layer?.id,h=r?s.map.findLayerById(r):null,c=i?.layer?.url;h?i.layer=h:c&&(i.layer=new this.FeatureLayer(c))}}),a?.forEach(t=>{if(t.hasOwnProperty("locator")){let i=t;if(i?.name==="ArcGIS World Geocoding Service"){let r=i.outFields||["Addr_type","Match_addr","StAddr","City"];i.outFields=r,i.singleLineFieldName="SingleLine"}i.url=i.url,delete i.url}})):e={...e,includeDefaultSources:!0},e}static{this.styles=f}willUpdate(e){e.has("searchConfiguration")&&this.watchSearchConfigurationHandler(),e.has("mapView")&&this.mapViewWatchHandler()}};p("map-search",n);export{n as MapSearch};
