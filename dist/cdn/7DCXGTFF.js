/*! All material copyright Esri, All Rights Reserved, unless otherwise specified.
See https://js.arcgis.com/6.0/esri/copyright.txt for details.
v6.0.0 */
import{a}from"./K2DOCFZZ.js";import"./YNHLWIGK.js";import"./S46HE37K.js";import"./4TEXP3CJ.js";import"./3DJMWTBG.js";import"./O66MJHID.js";import"./GCA65NUS.js";import"./A2GZ4DXF.js";import"./KLCG2BKT.js";import"./TAKGH2AB.js";import"./C26WNQ6U.js";import"./2LE4TLUC.js";import{a as d}from"./2HUMTOQY.js";import{d as c,e as r,g as n,n as h,s as p}from"./RZABVNS7.js";import"./OZLJJNY3.js";var g=c`/** @license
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
 */:host{@apply block;}.container-border{@apply p-4;}.icon-text{@apply truncate;}`,o=class extends h{constructor(){super(...arguments),this.groupId="",this._translations=d({name:"solution-item-sharing"}),this.sharing=[]}static{this.properties={groupId:3,locale:1,_translations:16,sharing:16}}static{this.styles=g}willUpdate(e){e.has("groupId")&&(this.hasUpdated||this.groupId!=="")&&this.itemIdWatchHandler(),e.has("locale")&&this.localeWatchHandler()}itemIdWatchHandler(){let e=a.getItemInfo(this.groupId);this.sharing=e?.groupDetails||[]}async localeWatchHandler(){this.el.lang=this.locale}load(){}render(){return r`<div class="container-border"><calcite-label>${this._translations.groupInfo}</calcite-label>${this._renderItems(this.sharing)}</div>`}async getShareInfo(){return this.sharing}_renderItems(e){return e&&e.length>0?e.map(t=>r`<calcite-label layout=inline><calcite-switch .checked=${t.shareItem} id=${t.id??n} name=setting @calciteSwitchChange=${this._updateItem} scale=m value=enabled></calcite-switch><solution-item-icon .type=${t.type} .typeKeywords=${t.typeKeywords}></solution-item-icon><span class="icon-text" title=${t.title??n}>${t.title}</span></calcite-label>`):null}_updateItem(e){let t=e.target.id;this.sharing=this.sharing.map(s=>{if(s.id===t){s.shareItem=e.target.checked;let i=a.getItemInfo(t);if(i){if(s.shareItem)i.groups?i.groups.indexOf(this.groupId)<0&&i.groups.push(this.groupId):i.groups=[this.groupId];else if(i.groups){let l=i.groups.indexOf(this.groupId);l>-1&&i.groups.splice(l,1)}a.setItemInfo(i)}}return s})}};p("solution-item-sharing",o);export{o as SolutionItemSharing};
