import * as PDFLabels from '../assets/arcgis-pdf-creator/PDFLabels';
/**
 * Exports a PDF of labels.
 *
 * @param filename Name to use for file (without file extension); defaults to "export"
 * @param labels Labels to write
 * @param labelPageDescription Page format to use for labels
 * @param title Title for each page
 * @param initialImageDataUrl Data URL of image for first page
 */
export declare function exportPDF(filename: string, labels: string[][], labelPageDescription: PDFLabels.ILabel, title?: string, initialImageDataUrl?: string): void;
