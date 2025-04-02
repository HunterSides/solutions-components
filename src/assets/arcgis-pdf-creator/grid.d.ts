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
import * as PDFCreator from "./PDFCreator";
export interface IGridOptions {
    numAcross: number;
    numDown: number;
    x0: number;
    y0: number;
    width: number;
    height: number;
    horizGap: number;
    vertGap: number;
    lineProperties: PDFCreator.ILineProperties;
}
export interface IMeasurementLineOptions {
    /**
     * Length of each tick mark in inches
     */
    tickLength?: number;
    /**
     * Gap between each tick mark in inches
     */
    tickInterval?: number;
    lineProperties?: PDFCreator.ILineProperties;
}
/**
 * Draws a grid of boxes with optional gaps between boxes.
 *
 * @param PDFCreator PDF-drawing library
 * @param numAcross Number of boxes in each row
 * @param numDown Number of boxes in each column
 * @param x0 Offset in doc units to left edge of leftmost column of boxes
 * @param y0 Offset in doc units to top edge of topmost row of boxes
 * @param width Width of each box in doc units
 * @param height Height of each box in doc units
 * @param horizGap Gap in doc units between two boxes in the same row
 * @param vertGap Gap in doc units between two boxes in the same column
 * @param lineProperties Drawing properties for grid lines
 */
export declare function drawGridOfBoxes(PDFCreator: PDFCreator.PDFCreator, options?: IGridOptions): void;
/**
 * Draws a set of horizontal tick marks down the page.
 *
 * @param PDFCreator PDF-drawing library
 * @param yTickTop Vertical offset in doc units to topmost tick mark
 * @param xTickLeft Horizontal offset in doc units from left of page to left of each tick mark
 * @param numberOfTicks Number of lines to draw in set
 * @param tickLength Length of each tick mark in doc units
 * @param tickInterval Gap between each tick mark in doc units
 */
export declare function drawHorizontallMeasurementTicks(PDFCreator: PDFCreator.PDFCreator, yTickTop: number, xTickLeft: number, numberOfTicks: number, tickLength: number, tickInterval: number): void;
/**
 * Draws a measurement grid useful for checking scaling and for adjusting offsets.
 *
 * @param PDFCreator PDF-drawing library
 * @param tickOptions Drawing properties for ticks
 *
 * @note Note that grid lines will not appear if outside of printer's page print area
 */
export declare function drawMeasurementLines(PDFCreator: PDFCreator.PDFCreator, options?: IMeasurementLineOptions): void;
/**
 * Draws a set of vertical tick marks across the page.
 *
 * @param PDFCreator PDF-drawing library
 * @param xLeftTick Horizontal offset in doc units to leftmost tick mark
 * @param yTickTop Vertical offset in doc units from top of page to top of each tick mark
 * @param numberOfTicks Number of lines to draw in set
 * @param tickLength Length of each tick mark in doc units
 * @param tickInterval Gap between each tick mark in doc units
 */
export declare function drawVerticalMeasurementTicks(PDFCreator: PDFCreator.PDFCreator, xLeftTick: number, yTickTop: number, numberOfTicks: number, tickLength: number, tickInterval: number): void;
/**
 * Calculates the number of ticks to draw given the total dimension and margins.
 *
 * @param total Total dimension of space to fill with tick marks;, e.g., width
 * @param marginA A margin to remove from the total; e.g., left margin
 * @param marginB A margin to remove from the total; e.g., right margin
 * @param interval Gap between tick marks
 *
 * @return Number of ticks; assumes that ticks start at marginA and continue to marginB
 */
export declare function numberOfTicks(total: number, marginA: number, marginB: number, interval: number): number;
