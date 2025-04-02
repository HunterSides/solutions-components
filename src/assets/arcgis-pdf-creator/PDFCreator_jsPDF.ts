/** @license
 * Copyright 2022 Esri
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

/*
  This module contains a class that provides an interface to the jsPDF PDF library.

  Superclass: PDFCreator
  Subclass for the jsPDF library: PDFCreator_jsPDF
*/

import * as PDFCreator from "./PDFCreator";
import { jsPDF } from "jspdf";

//--------------------------------------------------------------------------------------------------------------------//

export class PDFCreator_jsPDF extends PDFCreator.PDFCreator {

  public jsDoc: jsPDF;

  public constructor(
    jspdfToUse: jsPDF | undefined
  ) {
    super();
    if (jspdfToUse) {
      this.jsDoc = jspdfToUse;
    }
  }

  //-- Public methods ------------------------------------------------------------------------------------------------//

  /**
   * Adds a page to the document being created.
   *
   * @class PDFCreator_jsPDF
   */
  public override addPage(
  ): void {
    super.addPage();

    this.jsDoc.addPage();

    if (this.pageOptions.drawNeatline) {
      this.drawNeatline();
    }
  }

  /**
   * Converts a locale into a jsPDF language code.
   *
   * @param lang Locale such as "en" or "en-gb"
   * @returns jsPDF_lang_code jsPDF language code such as "en" or "en-GB", mapping AGO locales "it-it" & "pt-pt"
   * into "it" & "pt", respectively, to match jsPDF offering
   *
   * @class PDFCreator_jsPDF
   */
  public convertLocaleToJsPDFLanguageCode(
    lang: string
  ): jsPDF_lang_code {
    let jsPDF_lang: jsPDF_lang_code;
    if (lang === "it-it") {
      jsPDF_lang = "it" as jsPDF_lang_code;
    } else  if (lang === "pt-pt") {
      jsPDF_lang = "pt" as jsPDF_lang_code;
    } else {
      const langParts = lang.split("-");
      if (langParts.length === 1) {
        jsPDF_lang = lang as jsPDF_lang_code;
      } else {
        jsPDF_lang = (langParts[0] + "-" + langParts[1].toUpperCase()) as jsPDF_lang_code;
      }
    }

    return jsPDF_lang;
  }

  /**
   * Draws a PNG image into the page.
   *
   * @params imageDataUrl Image to add to page
   * @params options Position information
   *
   * @class PDFCreator
   */
  public override drawImage(
    imageDataUrl: string,
    options: PDFCreator.IImageOptions
  ): void {
    const alias = "";  // "alias of the image (if used multiple times)"
    const compression = "NONE";  // "compression of the generated JPEG, can have the values 'NONE', 'FAST', 'MEDIUM' and 'SLOW'"
    const rotation = 0; // "rotation of the image in degrees (0-359)"
    this.jsDoc.addImage(imageDataUrl, "PNG", options.x, options.y, options.width, options.height,
      alias, compression, rotation);
  }

  /**
   * @class PDFCreator_jsPDF
   */
  public override drawLine(
    options: PDFCreator.ILineOptions
  ): void {
    // Update this.lineOptions
    super.drawLine(options);

    this.jsDoc.line(
      this.pageOptions.leftMargin + (this.lineOptions.x1  || 0),
      this.pageOptions.topMargin + (this.lineOptions.y1 || 0),
      this.pageOptions.leftMargin + (this.lineOptions.x2 || 0),
      this.pageOptions.topMargin + (this.lineOptions.y2 || 0),
      (this.lineOptions.lineProperties?.color ? "S" : "")  // line vs. nothing
    );
  }

  /**
   * @class PDFCreator_jsPDF
   */
  public override drawRectangle(
    options: PDFCreator.IRectangleOptions
  ): void {
    // Update this.rectangleOptions
    super.drawRectangle(options);

    this.jsDoc.rect(
      this.pageOptions.leftMargin + (this.rectangleOptions.left || 0),
      this.pageOptions.topMargin + (this.rectangleOptions.top || 0),
      this.rectangleOptions.width || 0, (this.rectangleOptions.height || 0),
      (this.rectangleOptions.lineProperties?.color ?
        (this.rectangleOptions?.fillColor ? "FD" : "S") :  // border + fill vs. border only
        (this.rectangleOptions?.fillColor ? "F" : "")      // fill only vs. nothing
      )
    );
  }

  /**
   * @class PDFCreator_jsPDF
   */
  public override drawTable(
    text: string[][],
    options: PDFCreator.ITableOptions
  ): void {
    // Update this.tableOptions
    super.drawTable(text, options);

    /*
    let left = this.pageOptions.leftRightMargin + this.textOptions.left;
    if (this.lang === "ar" || this.lang === "he") {
      const textWidth =
        (this.jsDoc.context2d.measureText(text[0][0]) as any).width *  //???
        this.fontProps.fontResolutionInchesPerPoint;
      left = this.pageOptions.width - this.pageOptions.leftRightMargin - textWidth - this.textOptions.left;
    }
    this.jsDoc.text(
      text[0][0],  //???
      left,
      this.pageOptions.topBottomMargin + this.textOptions.top
    );
    */

    const left = this.pageOptions.leftMargin + (this.textOptions.left || 0);
    const top = this.pageOptions.topMargin + (this.textOptions.top || 0);
    this.jsDoc.text(text[0][0], left, top);
  }

  /**
   * @class PDFCreator_jsPDF
   */
  public override drawText(
    text: string,
    options: PDFCreator.ITextOptions
  ): void {
    // Update this.textOptions
    super.drawText(text, options);

    let left = this.pageOptions.leftMargin + (this.textOptions.left || 0);
    if (this.lang === "ar" || this.lang === "he") {
      const textWidth =
        (this.jsDoc.context2d.measureText(text) as any).width *
        this.fontProps.fontResolutionInchesPerPoint;
      left = this.pageOptions.width - this.pageOptions.leftMargin - textWidth - (this.textOptions.left || 0);
    }
    const top = this.pageOptions.topMargin + (this.textOptions.top || 0) + this.fontAscenderBaselineHeight(this.textOptions.fontPoints || 0);
    this.jsDoc.text(text, left, top);
  }

  /**
   * Estimates with width of a string.
   *
   * @param {string} text String to estimate
   * @param fontSize Text size in points
   * @returns {number} Estimated width of text in doc units
   *
   * @class PDFCreator_jsPDF
   */
  public override getTextWidth(
    text: string,
    fontSize: number
  ): number {
    return this.jsDoc.getStringUnitWidth(text) * fontSize / this.jsDoc.internal.scaleFactor;
  }

  /**
   * @class PDFCreator_jsPDF
   */
  public override async initialize(
    pageProperties: PDFCreator.IPageProperties = {},
    dataPath = "",
    lang = "en",
    title = "",
    drawNeatline = false
  ): Promise<void> {
    await super.initialize(pageProperties, dataPath, lang, title, drawNeatline);

    // Start the PDF document if it hasn't already been started
    if (!this.jsDoc) {
      this.jsDoc = new jsPDF({
        format: pageProperties.pageType === PDFCreator.EPageType.A4 ? "a4" : "letter",
        orientation: "portrait",
        putOnlyUsedFonts: true,
        unit: "in"
      });
    }

    this.jsDoc.setDocumentProperties({
      title: this.title,
      keywords: "Created with ArcGIS Online"
    });

    if (this.pageOptions.drawNeatline) {
      this.drawNeatline();
    }

    await this.setFont(lang)
  }

  /**
   * @class PDFCreator_jsPDF
   */
  public override save(
  ): void {
    this.jsDoc.save(this.title + ".pdf");
  }

  /**
   * @class PDFCreator_jsPDF
   */
  public override setDrawColor(
    drawColor: string,
    opacity = 1  // 0..1
  ): void {
    const rgb = this.hexToRGB(drawColor, opacity);
    // String inputs are in range 0..1, but jsPDF's TypeScript definitions don't have that variant
    this.jsDoc.setDrawColor(rgb.r.toString() as any, rgb.g.toString() as any, rgb.b.toString() as any);
  }

  /**
   * @class PDFCreator_jsPDF
   */
  public override setFillColor(
    fillColor: string,
    opacity = 1  // 0..1
  ): void {
    const rgb = this.hexToRGB(fillColor, opacity);
    // String inputs are in range 0..1, but jsPDF's TypeScript definitions don't have that variant
    this.jsDoc.setFillColor(rgb.r.toString() as any, rgb.g.toString() as any, rgb.b.toString() as any);
  }

  /**
   * @class PDFCreator_jsPDF
   */
  public override setFont(
    lang: string
  ): Promise<void> {
    this.jsDoc.setLanguage(this.convertLocaleToJsPDFLanguageCode(lang));

    const fontFileName = this.getFontFileName(lang);

    // Short-circuit loading font if we already have it.
    if (this.jsDoc.existsFileInVFS(fontFileName + ".ttf")) {
      this.jsDoc.setFont(fontFileName, "normal", "normal");
      return Promise.resolve();
    }

    // Load the necessary font file
    return fetch(this.dataPath + fontFileName + ".txt")
    .then(
      (fontFile) => {
        return fontFile.text();
      }
    )
    .then(
      (font) => {
        this.jsDoc.addFileToVFS(fontFileName + ".ttf", font);
        this.jsDoc.addFont(fontFileName + ".ttf", fontFileName, "normal", "normal");
        this.jsDoc.setFont(fontFileName, "normal", "normal");
        return Promise.resolve();
      }
    );
  }

  /**
   * @class PDFCreator_jsPDF
   */
  public override setFontColor(
    fontColor: string
  ): void {
    const rgb = this.hexToRGB(fontColor);
    // String inputs are in range 0..1, but jsPDF's TypeScript definitions don't have that variant
    this.jsDoc.setTextColor(rgb.r.toString() as any, rgb.g.toString() as any, rgb.b.toString() as any);
  }

  /**
   * @class PDFCreator_jsPDF
   */
  public override setFontSize(
    fontPoints: number
  ): void {
    this.jsDoc.setFontSize(fontPoints);
  }

  /**
   * @class PDFCreator_jsPDF
   */
  public override setLineWidth(
    width: number
  ): void {
    this.jsDoc.setLineWidth(width);
  }

}

/**
 * Enumeration of putatively supported locales in jsPDF copied from jsPDF.
 */
type jsPDF_lang_code =
  | "af"
  | "an"
  | "ar"
  | "ar-AE"
  | "ar-BH"
  | "ar-DZ"
  | "ar-EG"
  | "ar-IQ"
  | "ar-JO"
  | "ar-KW"
  | "ar-LB"
  | "ar-LY"
  | "ar-MA"
  | "ar-OM"
  | "ar-QA"
  | "ar-SA"
  | "ar-SY"
  | "ar-TN"
  | "ar-YE"
  | "as"
  | "ast"
  | "az"
  | "be"
  | "bg"
  | "bn"
  | "br"
  | "bs"
  | "ca"
  | "ce"
  | "ch"
  | "co"
  | "cr"
  | "cs"
  | "cv"
  | "cy"
  | "da"
  | "de"
  | "de-AT"
  | "de-CH"
  | "de-DE"
  | "de-LI"
  | "de-LU"
  | "el"
  | "en"
  | "en-AU"
  | "en-BZ"
  | "en-CA"
  | "en-GB"
  | "en-IE"
  | "en-JM"
  | "en-NZ"
  | "en-PH"
  | "en-TT"
  | "en-US"
  | "en-ZA"
  | "en-ZW"
  | "eo"
  | "es"
  | "es-AR"
  | "es-BO"
  | "es-CL"
  | "es-CO"
  | "es-CR"
  | "es-DO"
  | "es-EC"
  | "es-ES"
  | "es-GT"
  | "es-HN"
  | "es-MX"
  | "es-NI"
  | "es-PA"
  | "es-PE"
  | "es-PR"
  | "es-PY"
  | "es-SV"
  | "es-UY"
  | "es-VE"
  | "et"
  | "eu"
  | "fa"
  | "fa-IR"
  | "fi"
  | "fj"
  | "fo"
  | "fr"
  | "fr-BE"
  | "fr-CA"
  | "fr-CH"
  | "fr-FR"
  | "fr-LU"
  | "fr-MC"
  | "fur"
  | "fy"
  | "ga"
  | "gd"
  | "gd-IE"
  | "gl"
  | "gu"
  | "he"
  | "hi"
  | "hr"
  | "hsb"
  | "ht"
  | "hu"
  | "hy"
  | "id"
  | "is"
  | "it"
  | "it-CH"
  | "iu"
  | "ja"
  | "ji"
  | "ka"
  | "kk"
  | "km"
  | "kn"
  | "ko"
  | "ko-KP"
  | "ko-KR"
  | "ks"
  | "ky"
  | "la"
  | "lb"
  | "lt"
  | "lv"
  | "mi"
  | "mk"
  | "ml"
  | "mo"
  | "mr"
  | "ms"
  | "mt"
  | "my"
  | "nb"
  | "ne"
  | "ng"
  | "nl"
  | "nl-BE"
  | "nn"
  | "no"
  | "nv"
  | "oc"
  | "om"
  | "or"
  | "pa"
  | "pa-IN"
  | "pa-PK"
  | "pl"
  | "pt"
  | "pt-BR"
  | "qu"
  | "rm"
  | "ro"
  | "ro-MO"
  | "ru"
  | "ru-MO"
  | "sa"
  | "sb"
  | "sc"
  | "sd"
  | "sg"
  | "si"
  | "sk"
  | "sl"
  | "so"
  | "sq"
  | "sr"
  | "sv"
  | "sv-FI"
  | "sv-SV"
  | "sw"
  | "sx"
  | "sz"
  | "ta"
  | "te"
  | "th"
  | "tig"
  | "tk"
  | "tlh"
  | "tn"
  | "tr"
  | "ts"
  | "tt"
  | "uk"
  | "ur"
  | "ve"
  | "vi"
  | "vo"
  | "wa"
  | "xh"
  | "zh"
  | "zh-CN"
  | "zh-HK"
  | "zh-SG"
  | "zh-TW"
  | "zu"
;
