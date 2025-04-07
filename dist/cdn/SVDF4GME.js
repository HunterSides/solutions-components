/*! All material copyright Esri, All Rights Reserved, unless otherwise specified.
See https://js.arcgis.com/6.0/esri/copyright.txt for details.
v6.0.0 */
import{a as n}from"./SCIMKER4.js";var p=["content","discussion","event","group","initiative","initiativeTemplate","org","organization","page","project","site","survey","template","user"];var s=e=>p.includes(e);var u=(e,a,o)=>{let i="/",r=n({type:e});if(s(r)){let t=r;t!=="content"&&(t=`${t}s`),i=`/workspace/${t}/${a}`,o&&(i+=`/${o}`)}return i};export{u as a};
