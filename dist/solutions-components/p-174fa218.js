/*!
 * Copyright 2022 Esri
 * Licensed under the Apache License, Version 2.0
 * http://www.apache.org/licenses/LICENSE-2.0
 */
import{l as t}from"./p-08ad0b7a.js";async function n(t){try{const n=await t.fetch("json",{cacheBust:!0});return Promise.resolve(n)}catch(t){console.error("Unable to get resource t9n data.")}}async function o(n){if(!n)return null;const[o]=await t(["esri/portal/PortalItemResource"]),a=await n.fetchResources({num:100}),r=`t9n/${null==n?void 0:n.id}.json`,e=new o({path:r,portalItem:n}),s=a.resources.filter((t=>t.resource.path===r));if(0!==s.length)return Promise.resolve(s[0].resource);{const t="application/json",o=new Blob([JSON.stringify({})],{type:t});try{await n.addResource(e,o);const t=await n.fetchResources(),a=`t9n/${null==n?void 0:n.id}.json`,r=t.resources.filter((t=>t.resource.path===a));return Promise.resolve(r[0].resource)}catch(t){return console.error("ERROR: ",t),Promise.reject(null)}}}export{n as f,o as g}