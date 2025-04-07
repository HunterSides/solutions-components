import { c as k } from "../../chunks/runtime.js";
import { l as m } from "../../chunks/loadModules.js";
import { j as _ } from "../../chunks/mapViewUtils.js";
import { html as o } from "lit";
import { createRef as p, ref as u } from "lit-html/directives/ref.js";
import { LitElement as g, createEvent as h, noShadowRoot as f } from "@arcgis/lumina";
import { css as b } from "@lit/reactive-element/css-tag.js";
/*! All material copyright Esri, All Rights Reserved, unless otherwise specified.
See https://js.arcgis.com/6.0/esri/copyright.txt for details.
v6.0.0 */
const C = b`@layer{/**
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
 */:host{display:block}.buttons-container{align-items:center;display:flex;padding:4px;color:var(--calcite-color-text-1)!important;background-color:var(--calcite-color-foreground-1)!important;border-block-start:1px solid var(--calcite-color-border-3);border-block-end:1px solid var(--calcite-color-border-3)}}`;
class F extends g {
  constructor() {
    super(...arguments), this.enableSnapping = !1, this.showUserImageInCommentsList = !1, this.showFullCommentTitle = !0, this._likeFieldAvailable = !1, this._likeCount = 0, this._disLikeCount = 0, this._dislikeFieldAvailable = !1, this._commentsAvailable = !1, this._isLikeBtnClicked = !1, this._isDislikeBtnClicked = !1, this._updating = !1, this._infoCard = p(), this._commentsList = p(), this._validFieldTypes = ["small-integer", "integer", "big-integer", "single", "long"], this.loadingStatus = h(), this.commentSelect = h(), this.addComment = h(), this.likeOrDislikeClicked = h(), this.featureSelectionChange = h();
  }
  static {
    this.properties = { enableSnapping: 5, mapView: 0, graphics: 0, reportingOptions: 0, layerItemsHash: 0, locale: 1, showUserImageInCommentsList: 5, showFullCommentTitle: 5, _likeFieldAvailable: 16, _likeCount: 16, _disLikeCount: 16, _dislikeFieldAvailable: 16, _commentsAvailable: 16, _isLikeBtnClicked: 16, _isDislikeBtnClicked: 16, _relatedFeaturesOIDs: 16, _updating: 16 };
  }
  static {
    this.styles = C;
  }
  static {
    this.shadowRootOptions = f;
  }
  //--------------------------------------------------------------------------
  //
  //  Watch handlers
  //
  //--------------------------------------------------------------------------
  /** Called each time the graphics prop is changed */
  async graphicsWatchHandler() {
    await this.getCompleteGraphic(this.graphics[0]), this.checkLikeDislikeFields(), await this.processComments();
  }
  //--------------------------------------------------------------------------
  //
  //  Methods (public)
  //
  //--------------------------------------------------------------------------
  /**
   * Refresh the features comments which will fetch like, dislike and update the component
   *
   * @returns Promise that resolves when the operation is complete
   */
  async refresh(i) {
    i && await this.getCompleteGraphic(i), await this.processComments(), i && this.isLikeDislikeConfigured(i.layer) ? this.graphics.length > 1 && this.checkLikeDislikeFields() : (this._likeFieldAvailable = !1, this._dislikeFieldAvailable = !1);
  }
  /** Go to the previous feature in the features widget */
  async back() {
    this._infoCard.value && this._infoCard.value.back();
  }
  /** Go to the next feature in the features widget */
  async next() {
    this._infoCard.value && this._infoCard.value.next();
  }
  /** Toggle the visibility of the features list view */
  async toggleListView() {
    this._infoCard.value && this._infoCard.value.toggleListView();
  }
  /**
   * Called once just after the component is first connected to the DOM.
   *
   * @returns Promise when complete
   */
  async load() {
    await this._initModules(), await this.getCompleteGraphic(this.graphics[0]), this.checkLikeDislikeFields(), await this.processComments();
  }
  render() {
    const i = this._relatedFeaturesOIDs?.length > 0 ? `objectId in(${this._relatedFeaturesOIDs})` : "1=0";
    return o`<calcite-panel><info-card .enableSnapping=${this.enableSnapping} .graphics=${this.graphics} .locale=${this.locale} .mapView=${this.mapView} @selectionChanged=${(e) => {
      this.featureSelectionChange.emit(e.detail);
    }} position=relative ${u(this._infoCard)}></info-card>${(this._likeFieldAvailable || this._dislikeFieldAvailable || this._commentsAvailable) && o`<div class="buttons-container">${this._commentsAvailable && o`<calcite-button appearance=transparent icon-end=speech-bubble kind=neutral @click=${() => {
      this.addComment.emit();
    }} scale=m>${this._relatedFeaturesOIDs.length}</calcite-button>` || ""}${this._likeFieldAvailable && o`<calcite-button appearance=transparent icon-end=thumbs-up .kind=${this._isLikeBtnClicked ? "brand" : "neutral"} .loading=${this._updating} @click=${this.onLikeButtonClick} scale=m>${this._likeCount ?? this._selectedGraphic.attributes[this._likeField] ?? 0}</calcite-button>` || ""}${this._dislikeFieldAvailable && o`<calcite-button appearance=transparent icon-end=thumbs-down .kind=${this._isDislikeBtnClicked ? "brand" : "neutral"} .loading=${this._updating} @click=${this.onDislikeButtonClick} scale=m>${this._disLikeCount ?? this._selectedGraphic.attributes[this._dislikeField] ?? 0}</calcite-button>` || ""}</div>` || ""}${this.relatedTableId && this._commentsAvailable && o`<feature-list class="height-full" .locale=${this.locale} .mapView=${this.mapView} @featureSelect=${(e) => {
      this.commentSelect.emit(e.detail);
    }} page-size=5 .selectedLayerId=${this.relatedTableId} .showFullTitle=${this.showFullCommentTitle} .showUserImageInList=${this.showUserImageInCommentsList} text-size=small .whereClause=${i} ${u(this._commentsList)}></feature-list>` || ""}</calcite-panel>`;
  }
  /**
   * Load esri javascript api modules
   *
   * @returns Promise resolving when function is done
   * @protected
   */
  async _initModules() {
    const [i, e] = await m(["esri/rest/support/RelationshipQuery", "esri/Graphic"]);
    this.RelationshipQuery = i, this.Graphic = e;
  }
  /**
   * Get complete graphic with complete attributes
   *
   * @param graphic selected feature graphic
   * @protected
   */
  async getCompleteGraphic(i) {
    if (i) {
      const e = i.layer, s = e.createQuery(), t = Number(i.getObjectId());
      if (!isNaN(t)) {
        s.objectIds = [t];
        const l = await e.queryFeatures(s);
        this._selectedGraphic = l.features[0];
      }
    }
  }
  /**
   * Process the comments functionality.
   * If comments are configured, fetches the related comments ans creates the input for comments list
   *
   * @protected
   */
  async processComments() {
    const i = this._selectedGraphic.layer;
    if (this.reportingOptions && this.reportingOptions[i.id] && this.reportingOptions[i.id].comment && i?.relationships && i.relationships?.length > 0) {
      const s = await _(this.mapView);
      let t = null, l = null;
      if (i?.relationships?.some((a) => {
        const n = s.filter((r) => i.url === r.url && r.layerId === a.relatedTableId);
        return n && n.length > 0 ? (t = n[0], l = a.id, !0) : !1;
      }), this.relatedTableId = t?.id ?? "", this.relatedTableId) {
        const a = this._selectedGraphic.attributes[i.objectIdField], n = new this.RelationshipQuery({
          objectIds: [a],
          outFields: ["*"],
          relationshipId: l
        }), r = await i.queryRelatedFeatures(n).catch((c) => {
          console.error(c);
        }), d = [];
        r[a] && r[a].features.forEach((c) => {
          d.push(c.attributes[t.objectIdField]);
        }), this._relatedFeaturesOIDs = d, this._commentsAvailable = !0;
      } else
        this._relatedFeaturesOIDs = [], this._commentsAvailable = !1;
    } else
      this._relatedFeaturesOIDs = [], this._commentsAvailable = !1, this.relatedTableId = "";
  }
  /**
   * Checks if the layers is configured for like dislike or not
   *
   * @param selectedLayer Feature layer
   * @returns boolean
   * @protected
   */
  isLikeDislikeConfigured(i) {
    let e = !1, s = !1;
    if (this.reportingOptions && this.reportingOptions[i.id]) {
      if (!this.reportingOptions[i.id].like && !this.reportingOptions[i.id].dislike)
        return !1;
      const t = this.reportingOptions[i.id].likeField, l = this.reportingOptions[i.id].dislikeField;
      if (!t && !l)
        return !1;
      i.fields.forEach((a) => {
        this._validFieldTypes.indexOf(a.type) > -1 && this.layerItemsHash[i.id].supportsUpdate && (a.name === t && this.reportingOptions[i.id].like ? e = !0 : a.name === l && this.reportingOptions[i.id].dislike && (s = !0));
      });
    }
    return e || s;
  }
  /**
   * Check if configured like or dislike fields are available in the selected layer
   *
   * @protected
   */
  checkLikeDislikeFields() {
    this._likeFieldAvailable = !1, this._dislikeFieldAvailable = !1, this._isLikeBtnClicked = !1, this._isDislikeBtnClicked = !1, this._likeCount = 0, this._disLikeCount = 0;
    const i = this._selectedGraphic.layer;
    if (this.reportingOptions && this.reportingOptions[i.id]) {
      if (this._likeField = this.reportingOptions[i.id].likeField || "", this._dislikeField = this.reportingOptions[i.id].dislikeField || "", !this._likeField && !this._dislikeField)
        return;
      i.fields.forEach((e) => {
        this._validFieldTypes.indexOf(e.type) > -1 && this.layerItemsHash[i.id].supportsUpdate && (e.name === this._likeField && this.reportingOptions[i.id].like ? (this._likeFieldAvailable = !0, this._likeCount = this._selectedGraphic.attributes[e.name]) : e.name === this._dislikeField && this.reportingOptions[i.id].dislike && (this._dislikeFieldAvailable = !0, this._disLikeCount = this._selectedGraphic.attributes[e.name]));
      }), this.getFromLocalStorage();
    }
  }
  /**
   * On like button click highlight the like button and update the feature
   *
   * @protected
   */
  onLikeButtonClick() {
    this._isDislikeBtnClicked && this._selectedGraphic.layer && this.reportingOptions[this._selectedGraphic.layer.id].dislike && this.onDislikeButtonClick(), this._isLikeBtnClicked = !this._isLikeBtnClicked, this._isLikeBtnClicked ? this._likeCount++ : this._likeCount--, this.updateFeaturesLikeDislikeField(this._likeField, this._isLikeBtnClicked);
  }
  /**
   * On dislike button click highlight the dislike button and update the feature
   *
   * @protected
   */
  onDislikeButtonClick() {
    this._isLikeBtnClicked && this._selectedGraphic.layer && this.reportingOptions[this._selectedGraphic.layer.id].like && this.onLikeButtonClick(), this._isDislikeBtnClicked = !this._isDislikeBtnClicked, this._isDislikeBtnClicked ? this._disLikeCount++ : this._disLikeCount--, this.updateFeaturesLikeDislikeField(this._dislikeField, this._isDislikeBtnClicked);
  }
  /**
   * Update the feature if user click on like or dislike button
   *
   * @param fieldName field name of the feature for like or dislike attribute
   * @param buttonClicked is like or dislike button clicked
   * @protected
   */
  async updateFeaturesLikeDislikeField(i, e) {
    const s = {}, t = this._selectedGraphic.layer;
    this._updating = !0;
    const l = this._selectedGraphic;
    l.attributes[i] = Number(l.attributes[i]) + (e ? 1 : -1), s[t.objectIdField] = l.attributes[t.objectIdField], s[i] = l.attributes[i];
    const a = new this.Graphic();
    a.attributes = s;
    const n = { updateFeatures: [a] };
    await t.applyEdits(n).then(() => {
      this._selectedGraphic = l, this.setInLocalStorage(), this._updating = !1, this.likeOrDislikeClicked.emit();
    }, (r) => {
      this._updating = !1, console.log(r);
    });
  }
  /**
   * Gets the like/dislike information form local storage and updates the like and dislike button states
   *
   * @protected
   */
  getFromLocalStorage() {
    const i = this._selectedGraphic.layer && this._selectedGraphic.layer.id, e = !isNaN(Number(i)) && i?.toString() && localStorage[i];
    if (e) {
      const t = JSON.parse(e).filter((l) => l.id === this._selectedGraphic.getObjectId());
      t.length > 0 && (this._isLikeBtnClicked = t[0].like, this._isDislikeBtnClicked = t[0].dislike);
    }
  }
  /**
   * Sets the like/dislike information for the current selected graphic in local storage
   *
   * @protected
   */
  setInLocalStorage() {
    const i = this._selectedGraphic.layer && this._selectedGraphic.layer.id, e = i?.toString() && localStorage[i];
    let s = [];
    if (e) {
      s = JSON.parse(e);
      const t = s.findIndex((l) => l.id === this._selectedGraphic.getObjectId());
      t >= 0 && s.splice(t, 1);
    }
    s.push({
      id: this._selectedGraphic.getObjectId(),
      like: this._isLikeBtnClicked && this._likeCount !== 0,
      dislike: this._isDislikeBtnClicked && this._disLikeCount !== 0
    }), i?.toString() && localStorage.setItem(i.toString(), JSON.stringify(s));
  }
  /** TODO: [MIGRATION] Consider inlining some of the watch functions called inside of this method to reduce boilerplate code */
  willUpdate(i) {
    i.has("graphics") && this.graphicsWatchHandler();
  }
}
k("feature-details", F);
export {
  F as FeatureDetails
};
