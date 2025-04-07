import { c as r } from "../../chunks/runtime.js";
import { _ as s } from "../../chunks/solution-store.js";
import { g as o, a as n } from "../../chunks/templates.js";
import { LitElement as i, createEvent as l, noShadowRoot as u } from "@arcgis/lumina";
/*! All material copyright Esri, All Rights Reserved, unless otherwise specified.
See https://js.arcgis.com/6.0/esri/copyright.txt for details.
v6.0.0 */
class c extends i {
  constructor() {
    super(...arguments), this.value = "", this.templates = [], this.stateLoaded = l();
  }
  static {
    this.properties = { value: 3, templates: 2, authentication: 0 };
  }
  static {
    this.shadowRootOptions = u;
  }
  //--------------------------------------------------------------------------
  //
  //  Lifecycle
  //
  //--------------------------------------------------------------------------
  connectedCallback() {
    super.connectedCallback(), this._handleValueChange(this.value), this._initValueObserver();
  }
  /** Renders the component. */
  render() {
    return null;
  }
  //--------------------------------------------------------------------------
  //
  //  Public Methods (async)
  //
  //--------------------------------------------------------------------------
  /**
   * Returns the store info for the supplied property name.
   *
   * @param propName Name of the property to return
   */
  async getStoreInfo(t) {
    return Promise.resolve(s.getStoreInfo(t));
  }
  /**
   * Loads a store when supplied with a non-empty value.
   *
   * @param newValue New store value to load
   */
  _handleValueChange(t) {
    if (t !== "") {
      const e = JSON.parse(t);
      s.setStoreInfo("solutionData", e);
      const a = o(e.templates);
      s.setStoreInfo("featureServices", a), s.setStoreInfo("spatialReferenceInfo", n(a, e)), this.templates = e.templates, this.stateLoaded.emit(s);
    }
  }
  /**
   * Initialize the observer that will monitor and respond to changes in the value.
   * When we get a new value we are dealing with a new solution and need to fetch the item's data and load the state.
   */
  _initValueObserver() {
    this._valueObserver = new MutationObserver((t) => {
      t.some((e) => {
        const a = e.target[e.attributeName];
        return e.type === "attributes" && e.attributeName === "value" && a !== e.oldValue ? (this._handleValueChange(a), !0) : !1;
      });
    }), this._valueObserver.observe(this.el, { attributes: !0, attributeOldValue: !0 });
  }
}
r("store-manager", c);
export {
  c as StoreManager
};
