/*! All material copyright Esri, All Rights Reserved, unless otherwise specified.
See https://js.arcgis.com/6.0/esri/copyright.txt for details.
v6.0.0 */
import{e,f as g}from"./RPTEZXIZ.js";var d=async(s,r)=>{let{id:u,slug:o}=s,l=u?{slug:o,existingId:u}:{slug:o};return s.slug=await g(l,r),s.typeKeywords=e(s.typeKeywords,s.slug),s};export{d as a};
