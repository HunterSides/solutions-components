/*!
 * Copyright 2022 Esri
 * Licensed under the Apache License, Version 2.0
 * http://www.apache.org/licenses/LICENSE-2.0
 */
'use strict';

const loadModules = require('./loadModules-e9d8977c.js');

async function fetchResourceData(resource) {
    try {
        const t9nData = await resource.fetch('json', { cacheBust: true });
        return Promise.resolve(t9nData);
    }
    catch (err) {
        console.error('Unable to get resource t9n data.');
    }
}
async function getPortalItemResource(portalItem) {
    if (!portalItem)
        return null;
    const [PortalItemResource] = await loadModules.loadModules(['esri/portal/PortalItemResource']);
    const existingResourcesRes = await portalItem.fetchResources({
        num: 100,
    });
    const path = `t9n/${portalItem === null || portalItem === void 0 ? void 0 : portalItem.id}.json`;
    const resource = new PortalItemResource({ path, portalItem });
    const existingResourceArr = existingResourcesRes.resources.filter(resourceItem => resourceItem.resource.path === path);
    if (existingResourceArr.length === 0) {
        const type = 'application/json';
        const content = new Blob([JSON.stringify({})], { type });
        try {
            await portalItem.addResource(resource, content);
            const existingResourcesRes = await portalItem.fetchResources();
            const path = `t9n/${portalItem === null || portalItem === void 0 ? void 0 : portalItem.id}.json`;
            const existingResourceArr = existingResourcesRes.resources.filter(resourceItem => resourceItem.resource.path === path);
            const existingResource = existingResourceArr[0].resource;
            return Promise.resolve(existingResource);
        }
        catch (err) {
            console.error('ERROR: ', err);
            return Promise.reject(null);
        }
    }
    else {
        const existingResource = existingResourceArr[0].resource;
        return Promise.resolve(existingResource);
    }
}

exports.fetchResourceData = fetchResourceData;
exports.getPortalItemResource = getPortalItemResource;
