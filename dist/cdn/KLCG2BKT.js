/*! All material copyright Esri, All Rights Reserved, unless otherwise specified.
See https://js.arcgis.com/6.0/esri/copyright.txt for details.
v6.0.0 */
function i(t){return typeof t!="string"||(t=t.trim(),t[t.length-1]==="/"&&(t=t.slice(0,-1))),t}function a(t){return t===void 0&&(t={}),t.portal?i(t.portal):t.authentication?t.authentication.portal:"https://www.arcgis.com/sharing/rest"}export{i as a,a as b};
