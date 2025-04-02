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
  This module contains a generic superclass that models a PDF creator
  and two subclasses that are adaptors to two PDF libraries. This structure
  enables us to choose the PDF library to work with since each has strengths
  over the other.

  Superclass: PDFCreator
  Subclass for the jsPDF library: PDFCreator_jsPDF
*/

//--------------------------------------------------------------------------------------------------------------------//

export enum EPageType {
  A4 = "A4",
  ANSI_A = "ANSI A"
}

export interface IFontProperties {
  fontFullHeightRatio: number;
  fontResolutionInchesPerPoint: number;
}

/**
 * Properties modifying line drawing.
 */
export interface  ILineProperties {
  /**
   * Color to be applied to line. Consists of a CSS-style RGB color value without "#", e.g., "00ffff".
   */
  color?: string;
  opacity?: number;  // 0..1
  thickness?: number,
}

/**
 * Properties describing page dimensions in doc units.
 */
export interface IPageProperties {
  /**
   * Description of page type; string version of EPageType
   */
  pageType?: string;

  /**
   * Left-side offset to print area of page.
   */
  leftMargin?: number;

  /**
   * Right-side offset to print area of page.
   */
  rightMargin?: number;

  /**
   * Top-side offset to print area of page.
   */
  topMargin?: number;

  /**
   * Bottom-side offset to print area of page.
   */
  bottomMargin?: number;
}

export interface IPageSize {
  /**
   * Full width of the page.
   */
  width: number;

  /**
   * Full height of the page.
   */
  height: number;
}

//--------------------------------------------------------------------------------------------------------------------//

export interface IImageOptions {
  x: number;  // inches from left margin
  y: number;  // inches from top margin
  width: number;  // inches
  height: number;  // inches
};

export interface ILineOptions {
  x1?: number;  // inches from left margin
  y1?: number;  // inches from top margin
  x2?: number;  // inches from left margin
  y2?: number;  // inches from top margin
  lineProperties?: ILineProperties;
}

export interface IPageOptions {
  pageType: EPageType;
  width: number;
  height: number;
  leftMargin: number;
  rightMargin: number;
  topMargin: number;
  bottomMargin: number;
  drawNeatline?: boolean;
}

export interface IRectangleOptions {
  left?: number;  // inches from left margin
  top?: number;  // inches from top margin
  width?: number;
  height?: number;
  lineProperties?: ILineProperties;
  /**
   * Color to be applied to fill. Consists of a CSS-style RGB color value without "#", e.g., "00ffff".
   */
  fillColor?: string;
  fillOpacity?: number;  // 0..1
}

export interface IRGB {
  r: number,  // 0..1
  g: number,  // 0..1
  b: number   // 0..1
}

export interface ITextOptions {
  left?: number;  // inches from left margin
  top?: number;  // inches from top margin
  fontPoints?: number;
  /**
   * Color to be applied to text. Consists of a CSS-style RGB color value without "#", e.g., "00ffff".
   */
  fontColor?: string;
}

export interface ITableOptions {
  lineProperties?: ILineProperties;
  textProperties?: ITextOptions;
}

//====================================================================================================================//

export class PDFCreator {
  // Properties are public for testing purposes

  public dataPath = "";
  public lang = "en";
  public title = "";

  public fontProps: IFontProperties = {
    fontResolutionInchesPerPoint: 1 / 72, // inches per font point
    fontFullHeightRatio: 1.28
  };

  public imageOptions: IImageOptions = {
    x: 0,  // inches from left margin
    y: 0,  // inches from top margin
    width: 0,  // inches
    height: 0,  // inches
  };

  public lineOptions: ILineOptions = {
    x1: 0,  // inches from left margin
    y1: 0,  // inches from top margin
    x2: 0,  // inches from left margin
    y2: 0,  // inches from top margin
    lineProperties: {
      thickness: 0.1,  // inches
      color: "000000",  // i.e., black
      opacity: 1  // 0..1
    }
  };

  public pageOptions: IPageOptions = {
    pageType: EPageType.ANSI_A,
    width: 8.5,  // inches
    height: 11,  // inches
    leftMargin: 0.25,  // inches
    rightMargin: 0.25,  // inches
    topMargin: 0.25,  // inches
    bottomMargin: 0.25,  // inches
    drawNeatline: false
  };

  public rectangleOptions: IRectangleOptions = {
    left: 0,  // inches
    top: 0,  // inches
    width: 8.5,  // inches
    height: 11,  // inches
    lineProperties: {
      thickness: 0.1,  // inches
      color: "000000",  // i.e., black
      opacity: 1  // 0..1
    },
    fillColor: "",  // i.e., no fill
    fillOpacity: 1  // 0..1
  };

  public tableOptions: ITableOptions = {
    lineProperties: {
      thickness: 0.1,  // inches
      color: "",  // i.e., no border
      opacity: 1  // 0..1
    },
    textProperties: {
      left: 0,  // inches
      top: 0,  // inches
      fontPoints: 1,  // points
      fontColor: "000000"  // i.e., black
    }
  };

  public textOptions: ITextOptions = {
    left: 0,  // inches
    top: 0,  // inches
    fontPoints: 1,  // points
    fontColor: "000000"  // i.e., black
  };

  //-- Static methods ------------------------------------------------------------------------------------------------//

  /**
   * @class PDFCreator
   */
  public static getPageSize(
    pageType: EPageType | string
  ): IPageSize {
    if (typeof pageType === "string") {
      pageType = pageType === EPageType.A4 ? EPageType.A4 : EPageType.ANSI_A;
    }

    switch (pageType) {
      case EPageType.A4:
        return {
          width: 8.25,
          height: 11.708333
        };
      case EPageType.ANSI_A:
        return {
          width: 8.5,
          height: 11
        };
      default:
        return {
          width: 8.5,
          height: 11
        };
    }
  }

  //-- Public methods ------------------------------------------------------------------------------------------------//

  /**
   * Adds a page to the document being created.
   *
   * @class PDFCreator
   */
  public addPage(
  ): void {
  }

  /**
   * Calculates a color intensity that emulates an opacity being applied to it.
   *
   * @param colorIntensity Color value to start with; range 0..1
   * @param opacity Opacity to apply; range 0..1
   *
   * @return Color intensity emulating the application of opacity. It works by applying the opacity value
   * to the input colorIntensity and adding the inverse of the opacity. E.g., if opacity is 1, the original
   * colorIntensity is returned; if opacity is 0, 1 is returned; if opacity is 0.5; colorIntensity/2 + 0.5 is
   * returned. It's odd, but when applied to an RGB value, it produces the desired effect.
   *
   * @class PDFCreator
   */
  public applyOpacity(
    colorIntensity: number,
    opacity: number
  ): number {
    const backgroundColorIntensity = 1;
    return (colorIntensity * opacity) + backgroundColorIntensity * (1 - opacity);
  }

  /**
   * Draws a PNG image into the page.
   *
   * @params imageDataUrl Image to add to page
   * @params options Position information
   *
   * @class PDFCreator
   */
  /* tslint:disable:no-unused-variable */
  public drawImage(
    _imageDataUrl: string,/* tslint:disable:no-unused-variable */
    _options: IImageOptions/* tslint:disable:no-unused-variable */
  ): void {
  }

  /**
   * @class PDFCreator
   */
  public drawLine(
    options: ILineOptions
  ): void {
    const updatedOptions: ILineOptions = {
      ...this.lineOptions,
      ...options
    };
    updatedOptions.lineProperties = {
      ...this.lineOptions.lineProperties,
      ...options.lineProperties
    };

    this.updateLineProperties(updatedOptions.lineProperties);

    this.lineOptions = updatedOptions;
  }

  /**
   * @class PDFCreator
   */
  public drawNeatline(
    lineProperties: ILineProperties = {
      thickness: 0.005,
      color: "0000ff",
      opacity: 0.2
    }
  ): void {
    this.drawRectangle({
      left: 0,
      top: 0,
      width: this.pageOptions.width - this.pageOptions.leftMargin - this.pageOptions.rightMargin,
      height: this.pageOptions.height - this.pageOptions.topMargin - this.pageOptions.bottomMargin,
      lineProperties
    } as IRectangleOptions);
  }

  /**
   * @class PDFCreator
   */
  public drawRectangle(
    options: IRectangleOptions
  ): void {
    const updatedOptions: IRectangleOptions = {
      ...this.rectangleOptions,
      ...options
    };
    updatedOptions.lineProperties = {
      ...this.lineOptions.lineProperties,
      ...options.lineProperties
    }

    this.updateLineProperties(updatedOptions.lineProperties);
    if (this.rectangleOptions.fillColor !== updatedOptions.fillColor ||
      this.rectangleOptions.fillOpacity !== updatedOptions.fillOpacity) {
      this.setFillColor(updatedOptions.fillColor || "",
        updatedOptions.fillOpacity);
    }

    this.rectangleOptions = updatedOptions;
  }

  /**
   * @class PDFCreator
   */
  public drawTable(
    _text: string[][],
    options: ITableOptions
  ): void {
    const updatedOptions: ITableOptions = {};
    updatedOptions.lineProperties = {
      ...this.tableOptions.lineProperties,
      ...options.lineProperties
    }
    updatedOptions.textProperties = {
      ...this.tableOptions.textProperties,
      ...options.textProperties
    }

    if (updatedOptions.textProperties.fontPoints &&
      this.tableOptions.textProperties?.fontPoints !== updatedOptions.textProperties.fontPoints) {
      this.setFontSize(updatedOptions.textProperties.fontPoints);
    }
    if (updatedOptions.textProperties.fontColor &&
      this.tableOptions.textProperties?.fontColor !== updatedOptions.textProperties.fontColor) {
      this.setFontColor(updatedOptions.textProperties.fontColor);
    }
    this.updateLineProperties(updatedOptions.lineProperties);

    this.tableOptions = updatedOptions;
  }

  /**
   * @class PDFCreator
   */
  public drawText(
    _text: string,
    options: ITextOptions
  ): void {
    const updatedOptions: ITextOptions = {
      ...this.textOptions,
      ...options
    };

    if (this.textOptions.fontPoints !== updatedOptions.fontPoints) {
      this.setFontSize(updatedOptions.fontPoints || 0);
    }
    if (this.textOptions.fontColor !== updatedOptions.fontColor) {
      this.setFontColor(updatedOptions.fontColor || "");
    }

    this.textOptions = updatedOptions;
  }

  /**
   * Calculates document units from top of font ascenders to baseline.
   *
   * @class PDFCreator
   */
  public fontAscenderBaselineHeight(
    fontPoints: number
  ): number {
    return fontPoints * this.fontProps.fontResolutionInchesPerPoint;
  }

  /**
   * Calculates document units from top of font ascenders to bottom of descenders.
   *
   * @class PDFCreator
   */
  public fontAscenderDescenderHeight(
    fontPoints: number
  ): number {
    return this.fontProps.fontFullHeightRatio * this.fontAscenderBaselineHeight(fontPoints);
  }

  /**
   * Returns the name of the font file supporting the specified locale.
   *
   * @param lang Locale such as "en" or "zh-tw"
   * @returns Font name, e.g., "0b7681dc140844ee9f409bdac249fbf0-japanese"
   *
   * @class PDFCreator
   */
  public getFontFileName(
    lang: string
  ): string {
    let fontFile = "0b7681dc140844ee9f409bdac249fbf0-general";

    if (lang === "ja") {
      fontFile = "0b7681dc140844ee9f409bdac249fbf0-japanese";
    } else if (lang === "ko") {
      fontFile = "0b7681dc140844ee9f409bdac249fbf0-korean";
    } else if (lang === "zh-cn") {
      fontFile = "0b7681dc140844ee9f409bdac249fbf0-simplified-chinese";
    } else if (lang === "zh-hk" || lang === "zh-tw") {
      fontFile = "0b7681dc140844ee9f409bdac249fbf0-traditional-chinese";
    }

    return fontFile;
  }

  /**
   * Estimates with width of a string.
   *
   * @param text String to estimate
   * @param fontSize Text size in points
   * @returns Estimated width of text using (points x 1/72 inches/point) * 0.6;
   * need to override this generalized function with a specific PDF generator;
   * the 0.6 width:height ratio comes from https://www.fhwa.dot.gov/publications/research/safety/98057/ch03.cfm#width
   *
   * @class PDFCreator
   */
  public getTextWidth(
    text: string,
    fontSize: number
  ): number {
    const ratioWidthToHeight = 0.6;

    // Return a value for testing
    return text.length * fontSize * this.fontProps.fontResolutionInchesPerPoint * ratioWidthToHeight;
  }

  /**
   * @class PDFCreator
   */
  public hexToRGB(
    hex: string,
    opacity = 1  // 0..1
  ): IRGB {
    const colorParts = /^([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return colorParts ? {
      r: this.applyOpacity(parseInt(colorParts[1], 16) / 255, opacity),
      g: this.applyOpacity(parseInt(colorParts[2], 16) / 255, opacity),
      b: this.applyOpacity(parseInt(colorParts[3], 16) / 255, opacity)
    } as IRGB : {
      r: 0,
      g: 0,
      b: 0
    };
  }

  /**
   * @class PDFCreator
   */
  public async initialize(
    pageProperties: IPageProperties = {},
    dataPath = "",
    lang = "en",
    title = "",
    drawNeatline = false
  ): Promise<void> {
    if (JSON.stringify(pageProperties) !== "{}") {
      this.pageOptions.pageType = pageProperties.pageType === EPageType.A4 ? EPageType.A4 : EPageType.ANSI_A;
      const pageSize = PDFCreator.getPageSize(this.pageOptions.pageType);
      this.pageOptions.width = pageSize.width;
      this.pageOptions.height = pageSize.height;
      this.pageOptions.leftMargin = pageProperties.leftMargin ?? this.pageOptions.leftMargin;
      this.pageOptions.rightMargin = pageProperties.rightMargin ?? this.pageOptions.rightMargin;
      this.pageOptions.topMargin = pageProperties.topMargin ?? this.pageOptions.topMargin;
      this.pageOptions.bottomMargin = pageProperties.bottomMargin ?? this.pageOptions.bottomMargin;
    }
    this.dataPath = dataPath;
    this.lang = lang;
    this.title = title || "PDF Document";
    this.pageOptions.drawNeatline = drawNeatline;

    return Promise.resolve();
  }

  /**
   * @class PDFCreator
   */
  public save(
  ): void {
  }

  /**
   * @class PDFCreator
   */
  /* tslint:disable:no-unused-variable */
  public setDrawColor(
    _drawColor: string,  // eslint-disable-line @typescript-eslint/no-unused-vars
    _opacity = 1  // eslint-disable-line @typescript-eslint/no-unused-vars
  ): void {
  }

  /**
   * @class PDFCreator
   */
  public setFillColor(
    _fillColor: string,  // eslint-disable-line @typescript-eslint/no-unused-vars
    _opacity = 1  // eslint-disable-line @typescript-eslint/no-unused-vars
  ): void {
  }

  /**
   * @class PDFCreator
   */
  public setFont(
    _lang: string  // eslint-disable-line @typescript-eslint/no-unused-vars
  ): Promise<void> {
    return Promise.resolve();
  }

  /**
   * @class PDFCreator
   */
  public setFontColor(
    _fontColor: string  // eslint-disable-line @typescript-eslint/no-unused-vars
  ): void {
  }

  /**
   * @class PDFCreator
   */
  public setFontSize(
    _fontPoints: number  // eslint-disable-line @typescript-eslint/no-unused-vars
  ): void {
  }

  /**
   * @class PDFCreator
   */
  public setLang(
    lang: string
  ): Promise<void> {
    if (this.lang !== lang) {
      this.lang = lang;
      return this.setFont(lang);
    } else {
      return Promise.resolve();
    }
  }

  /**
   * @class PDFCreator
   */
  public setLineWidth(
    _width: number  // eslint-disable-line @typescript-eslint/no-unused-vars
  ): void {
  }

  public updateLineProperties(
    updatedProps: ILineProperties
  ): void {
    if (!isNaN(Number(updatedProps.thickness)) && this.lineOptions.lineProperties?.thickness !== updatedProps.thickness) {
      this.setLineWidth(Number(updatedProps.thickness));  // Note that this changes the drawing width for ALL vectors!
    }
    if (this.lineOptions.lineProperties?.color !== updatedProps.color ||
      this.lineOptions.lineProperties?.opacity !== updatedProps.opacity ) {
      this.setDrawColor(updatedProps.color || "",
        updatedProps.opacity);  // Note that this changes the drawing color & opacity for ALL vectors!
    }
    this.lineOptions.lineProperties = updatedProps;
  }

}
