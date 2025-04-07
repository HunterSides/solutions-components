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
export declare enum EPageType {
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
export interface ILineProperties {
    /**
     * Color to be applied to line. Consists of a CSS-style RGB color value without "#", e.g., "00ffff".
     */
    color?: string;
    opacity?: number;
    thickness?: number;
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
export interface IImageOptions {
    x: number;
    y: number;
    width: number;
    height: number;
}
export interface ILineOptions {
    x1?: number;
    y1?: number;
    x2?: number;
    y2?: number;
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
    left?: number;
    top?: number;
    width?: number;
    height?: number;
    lineProperties?: ILineProperties;
    /**
     * Color to be applied to fill. Consists of a CSS-style RGB color value without "#", e.g., "00ffff".
     */
    fillColor?: string;
    fillOpacity?: number;
}
export interface IRGB {
    r: number;
    g: number;
    b: number;
}
export interface ITextOptions {
    left?: number;
    top?: number;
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
export declare class PDFCreator {
    dataPath: string;
    lang: string;
    title: string;
    fontProps: IFontProperties;
    imageOptions: IImageOptions;
    lineOptions: ILineOptions;
    pageOptions: IPageOptions;
    rectangleOptions: IRectangleOptions;
    tableOptions: ITableOptions;
    textOptions: ITextOptions;
    /**
     * @class PDFCreator
     */
    static getPageSize(pageType: EPageType | string): IPageSize;
    /**
     * Adds a page to the document being created.
     *
     * @class PDFCreator
     */
    addPage(): void;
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
    applyOpacity(colorIntensity: number, opacity: number): number;
    /**
     * Draws a PNG image into the page.
     *
     * @params imageDataUrl Image to add to page
     * @params options Position information
     *
     * @class PDFCreator
     */
    drawImage(_imageDataUrl: string, /* tslint:disable:no-unused-variable */ _options: IImageOptions): void;
    /**
     * @class PDFCreator
     */
    drawLine(options: ILineOptions): void;
    /**
     * @class PDFCreator
     */
    drawNeatline(lineProperties?: ILineProperties): void;
    /**
     * @class PDFCreator
     */
    drawRectangle(options: IRectangleOptions): void;
    /**
     * @class PDFCreator
     */
    drawTable(_text: string[][], options: ITableOptions): void;
    /**
     * @class PDFCreator
     */
    drawText(_text: string, options: ITextOptions): void;
    /**
     * Calculates document units from top of font ascenders to baseline.
     *
     * @class PDFCreator
     */
    fontAscenderBaselineHeight(fontPoints: number): number;
    /**
     * Calculates document units from top of font ascenders to bottom of descenders.
     *
     * @class PDFCreator
     */
    fontAscenderDescenderHeight(fontPoints: number): number;
    /**
     * Returns the name of the font file supporting the specified locale.
     *
     * @param lang Locale such as "en" or "zh-tw"
     * @returns Font name, e.g., "0b7681dc140844ee9f409bdac249fbf0-japanese"
     *
     * @class PDFCreator
     */
    getFontFileName(lang: string): string;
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
    getTextWidth(text: string, fontSize: number): number;
    /**
     * @class PDFCreator
     */
    hexToRGB(hex: string, opacity?: number): IRGB;
    /**
     * @class PDFCreator
     */
    initialize(pageProperties?: IPageProperties, dataPath?: string, lang?: string, title?: string, drawNeatline?: boolean): Promise<void>;
    /**
     * @class PDFCreator
     */
    save(): void;
    /**
     * @class PDFCreator
     */
    setDrawColor(_drawColor: string, // eslint-disable-line @typescript-eslint/no-unused-vars
    _opacity?: number): void;
    /**
     * @class PDFCreator
     */
    setFillColor(_fillColor: string, // eslint-disable-line @typescript-eslint/no-unused-vars
    _opacity?: number): void;
    /**
     * @class PDFCreator
     */
    setFont(_lang: string): Promise<void>;
    /**
     * @class PDFCreator
     */
    setFontColor(_fontColor: string): void;
    /**
     * @class PDFCreator
     */
    setFontSize(_fontPoints: number): void;
    /**
     * @class PDFCreator
     */
    setLang(lang: string): Promise<void>;
    /**
     * @class PDFCreator
     */
    setLineWidth(_width: number): void;
    updateLineProperties(updatedProps: ILineProperties): void;
}
