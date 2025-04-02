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
  This modules contains functions for drawing labels.
*/

import * as grid from "./grid";
import * as PDFCreator from "./PDFCreator";

//--------------------------------------------------------------------------------------------------------------------//

/**
 * Properties of a page of labels.
 */
export interface ILabel {
  /**
   * User-interface description of label type.
   */
  descriptionPDF: ILabelDescription;

  /**
   * Properties describing page dimensions of labels sheet.
   */
  labelSpec: ILabelSpec;
}

/**
 * User-interface description of label type.
 */
export interface ILabelDescription {
  /**
   * Width of label for display, e.g., "2-5/8"
   */
  labelWidthDisplay: string;

  /**
   * Height of label for display, e.g., "1"
   */
  labelHeightDisplay: string;

  /**
   * Number of labels on page, e.g., "30"
   */
  labelsPerPageDisplay: string;

  /**
   * Avery® part number, e.g., "*60"
   */
  averyPartNumber: string;
}

/**
 * Properties describing page dimensions of labels sheet.
 */
export interface ILabelSpec {
  /**
   * Flag indicating the nature of the label product, e.g., "AVERY", "CSV"
   */
  type: string;

  /**
   * Properties describing page dimensions in doc units.
   */
  pageProperties: PDFCreator.IPageProperties;

  /**
   * Count of labels across the width of the page
   */
  numLabelsAcross: number;

  /**
   * Count of labels down the length of the page
   */
  numLabelsDown: number;

  /**
   * Width of a label in doc units
   */
  labelWidth: number;

  /**
   * Height of a label in doc units
   */
  labelHeight: number;

  /**
   * Gap between each column of labels in doc units
   */
  horizGapIn: number;

  /**
   * Gap between each row of labels in doc units
   */
  vertGapIn: number;

  /**
   * Amount of padding within labels in doc units
   */
  labelPadding: number;

  /**
   * Font size for text put in each label in pixels
   */
  fontSizePx: number;

  /**
   * Maximum number of lines that a label is permitted to hold; subsequent lines will not be written
   */
  maxNumLabelLines: number;
}

/**
 * Function signature for reporting progress in function addLabelsToDoc.
 *
 */
export type IAddLabelsToDocProgressCallback = (
  /**
   * Percent done; range 0..100
   */
  percentDone: number
) => void;

//====================================================================================================================//

export class PDFLabels {
  // Properties are public for testing purposes

  public PDFCreator: PDFCreator.PDFCreator;
  public labelFormats: ILabel[];

  //-- Public methods ------------------------------------------------------------------------------------------------//

  /**
   * Add labels to a PDF doc, starting at the beginning of the specified PDF doc page.
   *
   * @param labels Array of labels; each label consists of one or more line strings
   * @param labelSpec Properties describing page dimensions of labels sheet
   * @param startingPageNum The 1-based page number to start printing labels into; page is assumed to be blank & to exist
   * @param heading Line to add at top of label page outside of labels
   * @param progressCallback Callback with percent done in range 0..100
   * @returns Promise which, when resolved, returns the 1-based page number of the last page containing labels
   *
   * @class PDFLabels
   */
  public addLabelsToDoc(
    labels: string[][],
    labelSpec: ILabelSpec,
    startingPageNum: number,
    heading?: string,
    progressCallback?: IAddLabelsToDocProgressCallback
  ): Promise<number> {
    return new Promise<number>((resolve) => {
      const labelsPerPageDisplay = labelSpec.numLabelsAcross * labelSpec.numLabelsDown;
      let column: number = 0;
      let row: number = 0;
      let currentLabelLeft: number;
      let currentLabelTop: number;
      const maxLabelTextWidth = labelSpec.labelWidth - (2 * labelSpec.labelPadding);

      // Draw
      let currentPageNum = startingPageNum;

      const topOfFirstLabel = (labelSpec.pageProperties.topMargin || 0) - this.PDFCreator.pageOptions.topMargin;

      if (heading) {
        this.drawSupplementalText(heading, 0, -0.1);
      }

      for (let iLabel = 0, iNonBlankLabel = 0; iLabel < labels.length; iLabel++) {
        if (progressCallback) {
          progressCallback(Math.round(iLabel / labels.length * 100));
        }

        // Trim lines and discard blank ones
        let labelLines = labels[iLabel].map((line) => line.trim()).filter((line) => line.length > 0);
        if (labelLines.length === 0) {
          continue;
        }

        // Are we at the beginning of a page or column?
        if (iNonBlankLabel % labelsPerPageDisplay === 0) {
          if (iNonBlankLabel > 0) {
            // Advance to next page
            this.PDFCreator.addPage();
            ++currentPageNum;

            if (heading) {
              this.drawSupplementalText(heading, 0, -0.1);
            }
          }

          // Prep the new page
          column = 0;
          currentLabelLeft = 0;
          row = 0;

        } else if (iNonBlankLabel % labelSpec.numLabelsDown === 0) {
          // Advance to next column
          currentLabelLeft = (++column * (labelSpec.labelWidth + labelSpec.horizGapIn));
          row = 0;
        }

        // Draw the label
        const minimumFontSize = 4;

        // Temporarily reduce the font size if we have more lines than the label can hold
        let fontPoints = labelSpec.fontSizePx;
        if (labelSpec.maxNumLabelLines < labelLines.length) {
          fontPoints = Math.max(
            Math.floor(labelSpec.maxNumLabelLines / labelLines.length * labelSpec.fontSizePx),
            minimumFontSize
          );
        }

        // Temporarily reduce the font size farther if label lines are too long
        fontPoints = this._getFontSizeForOverlongLines(labelLines, maxLabelTextWidth, fontPoints, minimumFontSize);

        // Clip overlong lines; append ellipses to clipped lines
        labelLines = this._clipOverlongLines(labelLines, maxLabelTextWidth, fontPoints);
        const labelLineHeight = this.PDFCreator.fontAscenderDescenderHeight(fontPoints);

        // Draw label
        currentLabelTop = topOfFirstLabel + (row++ * (labelSpec.labelHeight + labelSpec.vertGapIn));

        labelLines.forEach(
          (line) => {
            this.PDFCreator.drawText(
              line,
              {
                left: currentLabelLeft + labelSpec.labelPadding,
                top: currentLabelTop + labelSpec.labelPadding,
                fontPoints,
                fontColor: "000000"
              }
            );
            currentLabelTop += labelLineHeight;
          }
        );

        ++iNonBlankLabel;
      }

      if (progressCallback) {
        progressCallback(100);
      }

      resolve(currentPageNum);
    });
  }

  public drawLabelGuidelines(
    labelSpec: ILabelSpec,
    labelBoundaryLinesProperties: PDFCreator.ILineProperties
  ): void {
    // Label boundaries
    if (labelBoundaryLinesProperties !== null) {
      grid.drawGridOfBoxes(
        this.PDFCreator,
        {
          // Margins in the page spec are absolute but we draw in within the margins
          x0: (labelSpec.pageProperties.leftMargin || 0) - this.PDFCreator.pageOptions.leftMargin,
          y0: (labelSpec.pageProperties.topMargin || 0) - this.PDFCreator.pageOptions.topMargin,
          numAcross: labelSpec.numLabelsAcross,
          numDown: labelSpec.numLabelsDown,
          width: labelSpec.labelWidth,
          height: labelSpec.labelHeight,
          horizGap: labelSpec.horizGapIn,
          vertGap: labelSpec.vertGapIn,
          lineProperties: labelBoundaryLinesProperties
        }
      );
    }
  }

  /**
   * Draws supplemental text such as a heading or footer.
   *
   * @param text Text to draw
   * @param left Offset from left edge of document to left edge of text
   * @param top Offset from top of document to top of text
   */
  public drawSupplementalText(
    text: string,
    left: number,
    top: number
  ): void {
    const fontPoints= 6;
    this.PDFCreator.drawText(
      text,
      {
        left,
        top,
        fontPoints,
        fontColor: "000000"
      }
    );
  }

  /**
   * Returns the UI descriptions of the label formats.
   *
   * @returns List of label format descriptions
   *
   * @class PDFLabels
   */
  public getAvailableLabelFormats(
  ): ILabelDescription[] {
    if (this.labelFormats.length > 0) {
      return this.labelFormats.map(
        (format: any) => format.descriptionPDF
      );
    } else {
      return [] as ILabelDescription[]
    }
  }

  /**
   * Returns the format of the specified label.
   *
   * @param averyPartNumber Avery® label base part number, e.g., "*60" (versus actual part numbers "5160", "8160",
   * "8460", "48160"--all of which are 1" x 2-5/8" rectangular labels)
   * @returns List of label format descriptions
   *
   * @class PDFLabels
   */
  public getLabelFormat(
    averyPartNumber: string
  ): ILabel | null {
    if (this.labelFormats.length > 0) {
      const matches = this.labelFormats.filter(
        (format: any) => averyPartNumber === format.descriptionPDF.averyPartNumber
      );
      if (matches.length > 0) {
        return matches[0];
      } else {
        return null;
      }
  } else {
      return null;
    }
  }

  /**
   * Loads language font file and label formats into a jsPDF `doc` object.
   *
   * @param PDFCreator PDF-drawing library
   * @throws TypeError "startPDFLabelDoc is stomping on labelFormats property" if the `labelFormats` property
   * is found in doc before the label formats are loaded into the doc.
   *
   * @class PDFLabels
   */
  public initialize(
    PDFCreator: PDFCreator.PDFCreator
  ): Promise<void> {
    this.PDFCreator = PDFCreator;

    // tslint:disable-next-line: no-floating-promises
    return this._loadLabelFormats(PDFCreator.dataPath)
    .then(
      (labelFormats: any) => {
        this.labelFormats = labelFormats;
        return Promise.resolve();
      }
    );
  }

  /**
   * Removes duplicates and empties, trims label lines, and returns a sorted list.
   *
   * @class PDFLabels
   */
  public removeDuplicates(
    labels: string[][]
  ): string[][] {
    // Screen out empty labels
    const nonEmptyLabels = labels.filter(
      (label) => Array.isArray(label) && label.length > 0
    );

    // Screen out duplicates and sort the results
    // Combine the lines of each label into a single string
    const compressedLabels =
      nonEmptyLabels.map(
        (label) => label.map(
          (labelLine) => labelLine.trim()
        )
        .join("?")
       );

    // Get unique values
    const uniqueLabels = {} as { [key: string] : boolean };
    compressedLabels.forEach(
      (comprLabel) => uniqueLabels[comprLabel] = true
    );

    // Sort the unique labels and reconstruct the lines of each label
    const screenedLabels = Object.keys(uniqueLabels)
      .sort()
      .map((label) => label.split("?"));

    return screenedLabels;
  }

  //-- Private methods -----------------------------------------------------------------------------------------------//

  /**
   * Calculates the baseline position of the first line of text in a label.
   *
   * @param labelTop Offset from top of document to top of label
   * @param labelHeight Height of each label in doc units
   * @param numLabelLines Number of lines to be drawn in the label
   * @param fontHeight Height of text in doc units
   * @param verticalFontGap Spacing between lines of text in doc units
   * @returns Baseline position
   *
   * @class PDFLabels
   * @private
   */
  public _calculateLabelFirstLineBase(
    labelTop: number,
    labelHeight: number,
    numLabelLines: number,
    fontHeight: number,
    verticalFontGap: number
  ): number {
    const labelVerticalMidpoint = labelTop + (labelHeight / 2);
    return labelVerticalMidpoint +
      (2 - numLabelLines) / 2 * fontHeight +
      (1 - numLabelLines) / 2 * verticalFontGap;
  }

  /**
   * Trims a set of text lines to fit within specified bounds.
   *
   * @param lines Text lines to be trimmed
   * @param maxTextWidth The maximum width permitted for the drawing of the text in doc units
   * @param fontSize Text size in points
   * @returns A copy of lines trimmed as necessary
   *
   * @class PDFLabels
   * @private
   */
  public _clipOverlongLines(
    lines: string[],
    maxTextWidth: number,
    fontSize: number
  ): string[] {
    const trimmedLines = [] as string[];

    lines.forEach(
      line => {
        line = line.trim();
        if (this.PDFCreator.getTextWidth(line, fontSize) > maxTextWidth) {
          do {
            line = line.slice(0, -1);
          } while (this.PDFCreator.getTextWidth(line, fontSize) > maxTextWidth);
          line += '...';
        }
        trimmedLines.push(line);
      }
    );

    return trimmedLines;
  }

  /**
   * Trims a set of text lines to fit within specified bounds.
   *
   * @param lines Text lines to be checked
   * @param maxTextWidth The maximum width permitted for the drawing of the text in doc units
   * @param preferredFontSize Initial text size in points
   * @param minimumFontSize The smallest acceptable font size in points
   * @returns The maximum of `minimumFontSize` and the font size in points that should help all lines
   * of the label to fit on the label
   *
   * @class PDFLabels
   * @private
   */
  public _getFontSizeForOverlongLines(
    lines: string[],
    maxTextWidth: number,
    preferredFontSize: number,
    minimumFontSize: number
  ): number {
    let fontSize = preferredFontSize;

    lines.forEach(
      line => {
        line = line.trim();
        if (this.PDFCreator.getTextWidth(line, fontSize) > maxTextWidth) {
          do {
            --fontSize;
          } while (this.PDFCreator.getTextWidth(line, fontSize) > maxTextWidth && fontSize > minimumFontSize);
        }
      }
    );

    return fontSize;
  }

  /**
   * Loads the label formats.
   *
   * @param dataPath Path to the library's data files
   * @returns Promise resolving to the label formats JSON
   *
   * @class PDFLabels
   * @private
   */
  public async _loadLabelFormats(
    dataPath: string
  ): Promise<ILabel[]> {
    const labelFormatsFile = await fetch(dataPath + "labelFormats.json")
    const labelFormatsJson = await labelFormatsFile.json();
    return labelFormatsJson;
  }

}
