/*!
 * All material copyright ESRI, All Rights Reserved, unless otherwise specified.
 * See https://github.com/Esri/calcite-design-system/blob/dev/LICENSE.md for details.
 * v3.0.0-next.89
*/
import{C as o}from"./XXNVFFEM.js";function r(n){return"opened"in n?n.opened:n.open}function t(n){requestAnimationFrame(()=>{n.transitionEl&&o(n.transitionEl,n.openTransitionProp,()=>{r(n)?n.onBeforeOpen():n.onBeforeClose()},()=>{r(n)?n.onOpen():n.onClose()})})}export{t as a};
