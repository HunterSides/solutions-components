/*! All material copyright ESRI, All Rights Reserved, unless otherwise specified.
See https://github.com/Esri/calcite-design-system/blob/dev/LICENSE.md for details.
v3.0.0-next.111 */
import{C as n}from"./WHQERKO3.js";function r(o){return o[o.openProp||"open"]}function i(o){requestAnimationFrame(()=>{o.transitionEl&&n(o.transitionEl,o.transitionProp,()=>{r(o)?o.onBeforeOpen():o.onBeforeClose()},()=>{r(o)?o.onOpen():o.onClose()})})}export{i as a};
