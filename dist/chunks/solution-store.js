import { c as S } from "./index.js";
import { E as o, C as I } from "./interfaces.js";
import { getItemDataAsJson as g, getPropWithDefault as m, EFileType as n, setCreateProp as h, updateItem as b, getProp as F, generateStorageFilePaths as y, SolutionTemplateFormatVersion as v, isSupportedFileType as R, getThumbnailFromStorageItem as T, removeItemResourceFile as w, updateItemResourceFile as k, copyFilesToStorageItem as P, setProp as D } from "@esri/solution-common";
/*! All material copyright Esri, All Rights Reserved, unless otherwise specified.
See https://js.arcgis.com/6.0/esri/copyright.txt for details.
v6.0.0 */
/**
 * @license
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
 */
const c = {
  solutionItemId: "",
  defaultWkid: void 0,
  solutionData: { metadata: {}, templates: [] },
  templateEdits: {},
  featureServices: [],
  spatialReferenceInfo: {
    enabled: !1,
    services: {}
  }
};
class E {
  /**
   * Creates an empty store.
   *
   * @protected
   */
  constructor() {
    this._hasChanges = !1, this._store = S({
      ...c
    });
  }
  /**
   * Creates singleton instance when accessed; default export from module.
   *
   * @returns Static instance of the class
   */
  static get Store() {
    return this._instance || (this._instance = new this());
  }
  /**
   * Returns the stored information of an item.
   *
   * @param itemId Id of item to fetch
   * @returns Item information or `undefined` if not found
   */
  getItemInfo(a) {
    const e = this._store.get("solutionData").templates;
    let t;
    return e.some((s) => a == s.itemId ? (t = s, !0) : !1), t || void 0;
  }
  /**
   * Returns a top-level store property: solutionItemId, defaultWkid, etc.
   *
   * @param propName Name of property
   * @returns Value of property
   */
  getStoreInfo(a) {
    return this._store.get(a);
  }
  /**
   * Loads a Solution into the store from AGO.
   *
   * @param solutionItemId Id of the solution represented in the store
   * @param authentication Credentials for fetching information to be loaded into the store
   * @returns Promise that resolves when task is done
   */
  async loadSolution(a, e) {
    this._authentication = e;
    const t = await g(a, e);
    if (t) {
      const s = m(t, "params.wkid.default", "");
      await this._prepareSolutionItemsForEditing(a, t.templates, e);
      const r = this._getFeatureServices(t.templates), i = this._getSpatialReferenceInfo(r, s);
      this._store.set("solutionItemId", a), this._store.set("defaultWkid", s), this._store.set("solutionData", t), this._store.set("featureServices", r), this._store.set("spatialReferenceInfo", i);
    }
    this._flagStoreHasChanges(!1);
  }
  /**
   * Queues the replacement of the thumbnail associated with a template item in the store.
   *
   * @param itemEdit Details of the template to modify, containing the new thumbnail in the `thumbnail`
   * property
   */
  replaceItemThumbnail(a) {
    a.resourceFilePaths.forEach((e) => {
      e.type === n.Thumbnail && (e.updateType === o.None ? e.updateType = o.Remove : (e.updateType === o.Add || e.updateType === o.Update) && (e.updateType = o.Obsolete));
    }), a.resourceFilePaths = a.resourceFilePaths.filter((e) => e.updateType != o.Obsolete), a.resourceFilePaths.push({
      blob: a.thumbnail,
      filename: a.thumbnail.name,
      type: n.Thumbnail,
      updateType: o.Add
    }), this.setItemInfo(a);
  }
  /**
   * Writes a Solution into AGO from the store. Must use `loadSolution` to continue with solution.
   *
   * @returns Promise that resolves when task is done
   */
  async saveSolution() {
    const a = this._store.get("solutionItemId"), e = this._store.get("solutionData"), t = this._store.get("spatialReferenceInfo"), s = this._store.get("featureServices");
    if (await this._prepareSolutionItemsForStorage(a, e.templates, this._authentication), this._updateFSSpatialReferenceInfoInTemplates(s, e.templates), t.enabled) {
      const i = {
        label: "Spatial Reference",
        valueType: "spatialReference",
        attributes: {
          required: !0
        }
      };
      t.default && (i.default = t.default), h(e, "params.wkid", i);
    } else
      h(e, "params.wkid", {});
    await b({
      id: a,
      text: e
    }, this._authentication);
  }
  /**
   * Stores information for item.
   *
   * @param itemEdit Item information
   */
  setItemInfo(a) {
    const e = this._store.get("solutionData");
    e.templates.some((s) => a.itemId == s.itemId ? (s = a, this._store.set("solutionData", e), this._flagStoreHasChanges(!0), !0) : !1);
  }
  /**
   * Sets a top-level store property: solutionItemId, defaultWkid, etc.
   *
   * @param propName Name of property
   * @param value Value of property
   */
  setStoreInfo(a, e) {
    this._store.set(a, e), this._flagStoreHasChanges(!0);
  }
  //------------------------------------------------------------------------------------------------------------------//
  /**
   * Provides access to protected methods for unit testing.
   *
   * @param methodName Name of protected method to run
   * @param arg1 First argument to forward to method, e.g., for "_prepareSolutionItemsForEditing", `solutionItemId`
   * @param arg2 Second argument to forward to method, e.g., for "_prepareSolutionItemsForEditing", `templates`
   * @param arg3 Third argument to forward to method, e.g., for "_prepareSolutionItemsForEditing", `authentication`
   * @returns
   */
  _testAccess(a, e, t, s) {
    switch (a) {
      case "_emptyTheStore":
        this._emptyTheStore();
        break;
      case "_getFeatureServices":
        return this._getFeatureServices(e);
      case "_getItemsSharedWithThisGroup":
        return this._getItemsSharedWithThisGroup(e, t);
      case "_getResourceFilePaths":
        return this._getResourceFilePaths(e, t, s);
      case "_getResourceStorageName":
        return this._getResourceStorageName(e, t);
      case "_getSpatialReferenceInfo":
        return this._getSpatialReferenceInfo(e, t);
      case "_prepareSolutionItemsForEditing":
        return this._prepareSolutionItemsForEditing(e, t, s);
      case "_prepareSolutionItemsForStorage":
        return this._prepareSolutionItemsForStorage(e, t, s);
      case "_splitFilename":
        return this._splitFilename(e);
      case "_updateFSSpatialReferenceInfoInTemplates":
        return this._updateFSSpatialReferenceInfoInTemplates(e, t);
    }
    return null;
  }
  /**
   * Returns the store to the empty state.
   *
   * @protected
   */
  _emptyTheStore() {
    this._store.set("solutionItemId", c.solutionItemId), this._store.set("defaultWkid", c.defaultWkid), this._store.set("solutionData", c.solutionData), this._store.set("templateEdits", c.templateEdits), this._store.set("featureServices", c.featureServices), this._store.set("spatialReferenceInfo", c.spatialReferenceInfo);
  }
  /**
   * Sets the store's flag indicating if it has changes and dispatches an event when
   * the flag value changes.
   *
   * @param flagHasChanges Current state of change in the store; if it doesn't match the value saved in this
   * object, an event is dispatched with the new value and the saved value is updated
   * @protected
   */
  _flagStoreHasChanges(a) {
    window.dispatchEvent(
      new CustomEvent("solutionStoreHasChanges", {
        detail: a,
        bubbles: !0,
        cancelable: !1,
        composed: !0
      })
    ), this._hasChanges = a;
  }
  /**
   * Gets a list of Feature Services that are not views.
   *
   * @param templates A list of item templates from the solution
   * @returns a list of feature services
   * @protected
   */
  _getCustomizableFeatureServices(a) {
    return a.reduce((e, t) => (t.type === "Feature Service" && (t?.item?.typeKeywords || []).indexOf("View Service") < 0 && e.push(t), e), []);
  }
  /**
   * Gets a list of Feature Services that are not views along with an enabled property that indicates
   * if the service currently uses a spatial reference variable.
   *
   * @param templates A list of item templates from the solution
   * @returns a list of feature service names and an enabled property to indicate
   * if they currently use a spatial reference variable.
   * @protected
   */
  _getFeatureServices(a) {
    return this._getCustomizableFeatureServices(a).map((t) => {
      const s = t.item.title || t.item.name, r = F(t, "properties.service.spatialReference.wkid");
      return {
        id: t.itemId,
        name: s,
        enabled: r.toString().startsWith(I),
        wkid: r
      };
    });
  }
  /**
   * Capture the key item details for a given group template
   *
   * @param template one of the templates from the current solution
   * @param templates full list of templates
   * @returns a list of IItemShare objects
   * @protected
   */
  _getItemsSharedWithThisGroup(a, e) {
    return e.reduce((t, s) => (s.itemId !== a.itemId && s.type !== "Group" && t.push({
      id: s.itemId,
      title: s.item.name || s.item.title,
      isShared: (s.groups || []).indexOf(a.itemId) > -1,
      shareItem: (s.groups || []).indexOf(a.itemId) > -1,
      type: s.type,
      typeKeywords: s.item.typeKeywords
    }), t), []);
  }
  /**
   * Generate storage file paths from the solution template
   *
   * @param solutionId the id of the current solution
   * @param template the current template from the solution
   * @param portal Portal where file is to be found
   * @returns a list of resource file infos
   * @protected
   */
  _getResourceFilePaths(a, e, t) {
    return y(t, a, e.resources, v).map((r) => (r.updateType = o.None, r));
  }
  /**
   * Generates a resource name from a storage file path.
   *
   * @param templateItemId The id of the template item whose resource this is; used as a prefix in the resource name
   * @param resourcePath Resource file infos
   * @returns The resource name to use when attaching a resource to the item.
   * @protected
   */
  _getResourceStorageName(a, e) {
    let t = a;
    switch (e.type) {
      case n.Data:
        t = `${t}_info_data`;
        break;
      case n.Info:
        t = `${t}_info`;
        break;
      case n.Metadata:
        t = `${t}_info_metadata`;
        break;
      case n.Resource:
        break;
      case n.Thumbnail:
        t = `${t}_info_thumbnail`;
        break;
    }
    let s = e.filename;
    e.type == n.Data && s && !R(s) && (s = s + ".zip", t += "z");
    const r = e.folder ? e.folder + "/" + s : s;
    return t + "/" + r;
  }
  /**
   * Extracts basic spatial reference information that is used to determine if a custom spatial reference parameter will
   * be exposed while deploying this solution and if so what feature services will support it and what will the default wkid be
   *
   * @param services a list of objects with service name and enabled property (indicates if they currently use a spatial reference var)
   * @param defaultWkid the default wkid
   * @returns an object that stores if a custom spatial reference parameter is enabled/disabled,
   * a list of services and if they are enabled/disabled, and the default wkid
   * @protected
   */
  _getSpatialReferenceInfo(a, e) {
    const t = {};
    a.forEach((r) => {
      t[r.name] = r.enabled;
    });
    const s = {
      enabled: !1,
      services: t
    };
    return e && (s.default = e), s;
  }
  /**
   * Create and store template items for the editor.
   *
   * @param solutionItemId Id of the solution represented in the store
   * @param templates A list of item templates from the solution
   * @param authentication Credentials for fetching information to be loaded into the store
   * @returns a promise that resolves when the templates are ready
   * @protected
   */
  async _prepareSolutionItemsForEditing(a, e, t) {
    const s = [];
    e.forEach((i) => {
      i.resourceFilePaths = this._getResourceFilePaths(a, i, t.portal), s.push(i.resourceFilePaths.length > 0 ? T(t, i.resourceFilePaths) : Promise.resolve()), i.groupDetails = i.type === "Group" ? this._getItemsSharedWithThisGroup(i, e) : [];
    });
    const r = await Promise.all(s);
    return e.forEach((i, l) => {
      i.thumbnail = r[l] ? r[l] : void 0;
    }), Promise.resolve();
  }
  /**
   * Prepares template items for sending to AGO by updating the resources held by the solution item.
   *
   * @param solutionItemId Id of the solution represented in the store
   * @param templates A list of item templates from the solution
   * @param authentication Credentials for fetching information to be loaded into the store
   * @returns a promise that resolves when the templates are ready
   * @protected
   */
  async _prepareSolutionItemsForStorage(a, e, t) {
    const s = [], r = [];
    return e.forEach((i) => {
      i.resourceFilePaths.forEach(async (l) => {
        const u = this._getResourceStorageName(i.itemId, l);
        switch (l.updateType) {
          case o.Add:
            const { prefix: d, suffix: _ } = this._splitFilename(u);
            i.resources.push(u), s.push({
              itemId: i.itemId,
              file: l.blob,
              folder: d,
              filename: _
            });
            break;
          case o.Update:
            r.push(
              new Promise(async (f) => {
                try {
                  await k(a, u, l.blob, t);
                } catch (p) {
                  console.log("Unable to update " + u + " for item " + i.itemId + ": " + JSON.stringify(p));
                }
                f();
              })
            );
            break;
          case o.Remove:
            r.push(
              new Promise(async (f) => {
                try {
                  await w(a, u, t), i.resources = i.resources.filter((p) => p !== u);
                } catch (p) {
                  console.log("Unable to remove " + u + " for item " + i.itemId + ": " + JSON.stringify(p));
                }
                f();
              })
            );
            break;
        }
        return Promise.resolve();
      }), delete i.thumbnail, delete i.groupDetails;
    }), Promise.all(r).then(async () => (s.length > 0 && await P(s, a, t), Promise.resolve()));
  }
  /**
   * Stores basic spatial reference information that is used to determine if a custom spatial reference parameter will
   * be exposed while deploying this solution and if so what feature services will support it and what will the default wkid be
   *
   * @param featureServices The configuration settings for a custom spatial reference by feature service
   * @param templates The templates in the current solution, which will be updated in place if
   * `spatialReferenceInfo.enabled` is true
   * @protected
   */
  _updateFSSpatialReferenceInfoInTemplates(a, e) {
    const t = this._getCustomizableFeatureServices(e);
    t.forEach((s) => {
      const r = a.find((i) => i.id === s.itemId);
      if (r) {
        const i = m(s, "properties.service.spatialReference", {});
        i.wkid = r.wkid, r.enabled && i.latestWkid && delete i.latestWkid, D(s, "properties.service.spatialReference", i);
      }
    }), e.forEach((s) => {
      const r = t.find((i) => i.itemId === s.itemId);
      if (r) {
        s.properties.service.spatialReference = {
          ...r.properties.service.spatialReference
        };
        const i = Number.parseInt(s.properties.service.spatialReference.wkid);
        isNaN(i) || (s.properties.service.spatialReference.wkid = i);
      }
    });
  }
  /**
   * Splits a pathed filename into a last term and a prefix; e.g., "a/b/c" returns "c" with a prefix of "a/b".
   *
   * @param filename Filename with optional path
   * @returns An object consisting of a `prefix` (undefined if `filename` does not contain a path) and a `suffix`--the
   * filename at the end of a path
   * @protected
   */
  _splitFilename(a) {
    const e = a.split("/");
    return {
      prefix: e.length > 1 ? e.slice(0, e.length - 1).join("/") : void 0,
      suffix: e[e.length - 1]
    };
  }
}
const z = E.Store;
export {
  z as _
};
