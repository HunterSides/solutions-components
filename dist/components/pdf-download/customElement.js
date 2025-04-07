import { c as n } from "../../chunks/runtime.js";
import { d as o, a as p } from "../../chunks/downloadUtils.js";
import { l as b } from "../../chunks/loadModules.js";
import { u as d } from "../../chunks/useT9n.js";
import { html as r } from "lit";
import { createRef as g, ref as c } from "lit-html/directives/ref.js";
import { LitElement as h } from "@arcgis/lumina";
import { css as m } from "@lit/reactive-element/css-tag.js";
/*! All material copyright Esri, All Rights Reserved, unless otherwise specified.
See https://js.arcgis.com/6.0/esri/copyright.txt for details.
v6.0.0 */
const P = [
  {
    descriptionPDF: {
      labelWidthDisplay: "2-5/8",
      labelHeightDisplay: "1",
      labelsPerPageDisplay: "30",
      averyPartNumber: "*60"
    },
    labelSpec: {
      type: "AVERY",
      pageProperties: {
        pageType: "ANSI A",
        leftMargin: 0.1875,
        rightMargin: 0.1875,
        topMargin: 0.5,
        bottomMargin: 0.5
      },
      numLabelsAcross: 3,
      numLabelsDown: 10,
      labelWidth: 2.625,
      labelHeight: 1,
      horizGapIn: 0.125,
      vertGapIn: 0,
      labelPadding: 0.1,
      fontSizePx: 11,
      maxNumLabelLines: 4
    }
  },
  {
    descriptionPDF: {
      labelWidthDisplay: "4",
      labelHeightDisplay: "1",
      labelsPerPageDisplay: "20",
      averyPartNumber: "*61"
    },
    labelSpec: {
      type: "AVERY",
      pageProperties: {
        pageType: "ANSI A",
        leftMargin: 0.15625,
        rightMargin: 0.15625,
        topMargin: 0.47637821,
        bottomMargin: 0.5
      },
      numLabelsAcross: 2,
      numLabelsDown: 10,
      labelWidth: 4,
      labelHeight: 1.0025,
      horizGapIn: 0.1875,
      vertGapIn: 0,
      labelPadding: 0.1,
      fontSizePx: 11,
      maxNumLabelLines: 4
    }
  },
  {
    descriptionPDF: {
      labelWidthDisplay: "4",
      labelHeightDisplay: "1-1/3",
      labelsPerPageDisplay: "14",
      averyPartNumber: "*62"
    },
    labelSpec: {
      type: "AVERY",
      pageProperties: {
        pageType: "ANSI A",
        leftMargin: 0.15625,
        rightMargin: 0.15625,
        topMargin: 0.81889808,
        bottomMargin: 0.83464612
      },
      numLabelsAcross: 2,
      numLabelsDown: 7,
      labelWidth: 4,
      labelHeight: 1.3352,
      horizGapIn: 0.1875,
      vertGapIn: 0,
      labelPadding: 0.1,
      fontSizePx: 11,
      maxNumLabelLines: 6
    }
  },
  {
    descriptionPDF: {
      labelWidthDisplay: "4",
      labelHeightDisplay: "2",
      labelsPerPageDisplay: "10",
      averyPartNumber: "*63"
    },
    labelSpec: {
      type: "AVERY",
      pageProperties: {
        pageType: "ANSI A",
        leftMargin: 0.15625,
        rightMargin: 0.15625,
        topMargin: 0.5,
        bottomMargin: 0.5
      },
      numLabelsAcross: 2,
      numLabelsDown: 5,
      labelWidth: 4,
      labelHeight: 2,
      horizGapIn: 0.1875,
      vertGapIn: 0,
      labelPadding: 0.1,
      fontSizePx: 12,
      maxNumLabelLines: 10
    }
  },
  {
    descriptionPDF: {
      labelWidthDisplay: "4",
      labelHeightDisplay: "3-1/3",
      labelsPerPageDisplay: "6",
      averyPartNumber: "*64"
    },
    labelSpec: {
      type: "AVERY",
      pageProperties: {
        pageType: "ANSI A",
        leftMargin: 0.15625,
        rightMargin: 0.15625,
        topMargin: 0.4724412,
        bottomMargin: 0.50000027
      },
      numLabelsAcross: 2,
      numLabelsDown: 3,
      labelWidth: 4,
      labelHeight: 3.342,
      horizGapIn: 0.1875,
      vertGapIn: 0,
      labelPadding: 0.1,
      fontSizePx: 14,
      maxNumLabelLines: 12
    }
  },
  {
    descriptionPDF: {
      labelWidthDisplay: "1-3/4",
      labelHeightDisplay: "1/2",
      labelsPerPageDisplay: "80",
      averyPartNumber: "*67"
    },
    labelSpec: {
      type: "AVERY",
      pageProperties: {
        pageType: "ANSI A",
        leftMargin: 0.307086375,
        rightMargin: 0.307086375,
        topMargin: 0.4724412,
        bottomMargin: 0.49606326
      },
      numLabelsAcross: 4,
      numLabelsDown: 20,
      labelWidth: 1.75,
      labelHeight: 0.50155,
      horizGapIn: 0.29527575,
      vertGapIn: 0,
      labelPadding: 0.1,
      fontSizePx: 8,
      maxNumLabelLines: 3
    }
  },
  {
    descriptionPDF: {
      labelWidthDisplay: "1-3/4",
      labelHeightDisplay: "2/3",
      labelsPerPageDisplay: "60",
      averyPartNumber: "*95"
    },
    labelSpec: {
      type: "AVERY",
      pageProperties: {
        pageType: "ANSI A",
        leftMargin: 0.28936983,
        rightMargin: 0.28936983,
        topMargin: 0.53937037,
        bottomMargin: 0.5511814
      },
      numLabelsAcross: 4,
      numLabelsDown: 15,
      labelWidth: 1.75,
      labelHeight: 0.6605,
      horizGapIn: 0.30708678,
      vertGapIn: 0,
      labelPadding: 0.1,
      fontSizePx: 8,
      maxNumLabelLines: 4
    }
  }
], u = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: P
}, Symbol.toStringTag, { value: "Module" })), y = m`/** @license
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
 */:host{display:block}`;
class D extends h {
  constructor() {
    super(...arguments), this.disabled = !1, this._translations = d({ name: "pdf-download" }), this._labelInfoElement = g();
  }
  static {
    this.properties = { defaultNumLabelsPerPage: 9, disabled: 5, locale: 1, _translations: 16 };
  }
  static {
    this.styles = y;
  }
  /** TODO: [MIGRATION] Consider inlining some of the watch functions called inside of this method to reduce boilerplate code */
  willUpdate(e) {
    e.has("locale") && this.localeWatchHandler();
  }
  //--------------------------------------------------------------------------
  //
  //  Watch handlers
  //
  //--------------------------------------------------------------------------
  /** Fetch translations when the locale is updated */
  async localeWatchHandler() {
    this.el.lang = this.locale;
  }
  //--------------------------------------------------------------------------
  //
  //  Methods (public)
  //
  //--------------------------------------------------------------------------
  /**
   * Downloads csv of mailing labels for the provided list of ids
   *
   * @param webmap Webmap containing layer
   * @param exportInfos Information about items to be exported
   * @param removeDuplicates When true a single label is generated when multiple featues have a shared address value
   * @param addColumnTitle Indicates if column headings should be included in output
   * @returns Promise resolving when function is done
   */
  async downloadCSV(e, i, a, l = !0) {
    return o(
      e,
      i,
      !0,
      // formatUsingLayerPopup
      a,
      l
    );
  }
  /**
   * Downloads pdf of mailing labels for the provided list of ids
   *
   * @param webmap Webmap containing layer
   * @param exportInfos Information about items to be exported
   * @param removeDuplicates When true a single label is generated when multiple featues have a shared address value
   * @param title Title for each page
   * @param initialImageDataUrl Data URL of image for first page
   * @returns Promise resolving when function is done
   */
  async downloadPDF(e, i, a = !1, l = "", t = "") {
    const s = this._labelInfoElement.value ? this._labelInfoElement.value.selectedOption?.value : "";
    return p(e, i, s, a, l, t);
  }
  /** Called once just after the component is first connected to the DOM. */
  async load() {
    await this._initModules();
  }
  /** Renders the component. */
  render() {
    return r`<calcite-select .disabled=${this.disabled} label ${c(this._labelInfoElement)}>${this._renderOptions()}</calcite-select>`;
  }
  //--------------------------------------------------------------------------
  //
  //  Functions (protected)
  //
  //--------------------------------------------------------------------------
  /**
   * Load esri javascript api modules
   *
   * @returns Promise resolving when function is done
   * @protected
   */
  async _initModules() {
    const [e] = await b(["esri/intl"]);
    this._intl = e;
  }
  /**
   * Gets the formatted pdf export size text
   *
   * @param labelInfo current user selected label info
   * @returns the pdf label as a string
   * @protected
   */
  _getLabelSizeText(e) {
    const i = e.descriptionPDF.labelsPerPageDisplay, a = e.descriptionPDF.labelWidthDisplay + " x " + e.descriptionPDF.labelHeightDisplay;
    return this._translations.pdfLabel ? this._translations.pdfLabel.replace("{{n}}", i).replace("{{labelSize}}", a) : "";
  }
  /**
   * Fetches the component's translations
   *
   * @protected
   */
  // protected async _getTranslations(): Promise<void> {
  //   const translations = await getLocaleComponentStrings(this.el);
  //   this._translations = translations[0] as typeof PdfDownload_T9n;
  // }
  /**
   * Renders the pdf export size options and adds them to the `select` component
   *
   * @protected
   */
  _renderOptions() {
    const e = u;
    return (e.default || e).sort((a, l) => {
      const t = parseInt(a.descriptionPDF.labelsPerPageDisplay, 10), s = parseInt(l.descriptionPDF.labelsPerPageDisplay, 10);
      return t < s ? -1 : t > s ? 1 : 0;
    }).map((a, l) => {
      let t = !1;
      return (this.defaultNumLabelsPerPage ? parseInt(a.descriptionPDF.labelsPerPageDisplay, 10) === this.defaultNumLabelsPerPage : l === 0) && (t = !0), r`<calcite-option .selected=${t} .value=${a}>${this._getLabelSizeText(a)}</calcite-option>`;
    });
  }
}
n("pdf-download", D);
export {
  D as PdfDownload
};
