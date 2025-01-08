/*!
 * All material copyright ESRI, All Rights Reserved, unless otherwise specified.
 * See https://github.com/Esri/calcite-design-system/blob/dev/LICENSE.md for details.
 * v3.0.0-next.69
*/
import{F as n}from"./DBURUFYJ.js";var a=new WeakMap,s=new WeakMap;function r(e){s.set(e,new Promise(t=>a.set(e,t)))}function u(e){a.get(e)()}function i(e){return s.get(e)}async function c(e){if(await i(e),!!n())return e.requestUpdate(),new Promise(t=>requestAnimationFrame(()=>t()))}export{r as a,u as b,i as c,c as d};
