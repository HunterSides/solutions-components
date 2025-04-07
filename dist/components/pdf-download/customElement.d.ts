/// <reference types="@arcgis/core/interfaces.d.ts" />
/// <reference types="../../index.d.ts" />
import { IExportInfos } from '../../utils/interfaces';
import { PropertyValues } from 'lit';
import { PublicLitElement as LitElement, JsxNode, TargetedEvent } from '@arcgis/lumina';

export declare class PdfDownload extends LitElement {
    /** number: The default number of labels per page to export */
    defaultNumLabelsPerPage: number;
    /** boolean: Controls the enabled/disabled state of download */
    disabled: boolean;
    /** string: Locale to use for translation of stings in the UI */
    locale: string;
    /**
     * Downloads csv of mailing labels for the provided list of ids
     *
     * @param webmap Webmap containing layer
     * @param exportInfos Information about items to be exported
     * @param removeDuplicates When true a single label is generated when multiple featues have a shared address value
     * @param addColumnTitle Indicates if column headings should be included in output
     * @returns Promise resolving when function is done
     */
    downloadCSV(webmap: __esri.Map, exportInfos: IExportInfos, removeDuplicates: boolean, addColumnTitle?: boolean): Promise<void>;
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
    downloadPDF(webmap: __esri.Map, exportInfos: IExportInfos, removeDuplicates?: boolean, title?: string, initialImageDataUrl?: string): Promise<void>;
}
