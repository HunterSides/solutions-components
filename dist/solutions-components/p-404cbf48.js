/*!
 * Copyright 2022 Esri
 * Licensed under the Apache License, Version 2.0
 * http://www.apache.org/licenses/LICENSE-2.0
 */
import{e as t}from"./p-0a24ad5f.js";import{a}from"./p-e996c38f.js";
/** @license
 * Copyright 2022 Esri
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
 */const e=async(a,e)=>(await t.exports.loadModules(a,e)).map((t=>t.__esModule&&t.default?t.default:t)),n=new Map([["ar","ar"],["bg","bg"],["bs","bs"],["ca","ca"],["cs","cs"],["da","da"],["de","de"],["el","el"],["en","en"],["es","es"],["et","et"],["fi","fi"],["fr","fr"],["he","he"],["hr","hr"],["hu","hu"],["id","id"],["it","it"],["ja","ja"],["ko","ko"],["lt","lt"],["lv","lv"],["nb","nb"],["nl","nl"],["pl","pl"],["pt-br","pt-BR"],["pt-pt","pt-PT"],["ro","ro"],["ru","ru"],["sk","sk"],["sl","sl"],["sr","sr"],["sv","sv"],["th","th"],["tr","tr"],["uk","uk"],["vi","vi"],["zh-cn","zh-CN"],["zh-hk","zh-HK"],["zh-tw","zh-TW"]]);async function s(t,a){const{api:n=4,type:s="decimal",places:r=2}=a||{};if(4===n){const[a]=await e(["esri/intl"]),n=a.convertNumberFormatToIntlOptions({places:r,type:s,digitSeparator:!0});return a.formatNumber(t,n)}const[o]=await e(["dojo/number"]);return o.format(t,{type:s,places:r})}
/** @license
 * Copyright 2022 Esri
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
 */function r(t){const a=t.closest("[lang]")??t.shadowRoot?.ownerDocument?.documentElement,e=(a?.lang||navigator?.language||"en").toLowerCase();return n.has(e)?n.get(e):n.has(e.slice(0,2))?n.get(e.slice(0,2)):"en"}function o(t,e){return new Promise(((n,s)=>{fetch(a(`assets/t9n/${t}/resources_${e}.json`)).then((t=>{t.ok?n(t.json()):s()}),(()=>s()))}))}async function c(t){const a=t.tagName.toLowerCase(),e=r(t);let n;try{n=await o(a,e)}catch(t){console.warn(`no locale for ${a} (${e}) loading default locale en.`),n=await o(a,"en")}return[n,e]}export{r as a,s as f,c as g,e as l}