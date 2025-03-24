/**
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
 */

// TODO should the pdf specific assets be in the local assets folder??
import * as pdfLabelFormats from './assets/data/labelFormats.json';
import * as downloadUtils from '../../utils/downloadUtils';
import type T9nStrings from './assets/t9n/messages.en.json';
import { loadModules } from '../../utils/loadModules';
import { IExportInfos } from '../../utils/interfaces';
import { useT9n } from '../../controllers/useT9n';
import { PropertyValues } from 'lit';
import { createRef } from 'lit-html/directives/ref.js';
import {
  LitElement,
  property,
  h,
  method,
  state,
  JsxNode,
} from '@arcgis/lumina';
import { styles } from './pdf-download.css';

declare global {
  interface DeclareElements {
    'pdf-download': PdfDownload;
  }
}

export class PdfDownload extends LitElement {

  static override styles = styles;

  /** TODO: [MIGRATION] Consider inlining some of the watch functions called inside of this method to reduce boilerplate code */
  override willUpdate(changes: PropertyValues<this>): void {
    if (changes.has('locale')) {
      this.localeWatchHandler();
    }
  }

  //--------------------------------------------------------------------------
  //
  //  Properties (public)
  //
  //--------------------------------------------------------------------------

  /** number: The default number of labels per page to export */
  @property() defaultNumLabelsPerPage: number;

  /** boolean: Controls the enabled/disabled state of download */
  @property() disabled = false;

  /** string: Locale to use for translation of stings in the UI */
  @property() locale: string;

  //--------------------------------------------------------------------------
  //
  //  State (internal)
  //
  //--------------------------------------------------------------------------

  /**
   * Contains the translations for this component.
   * All UI strings should be defined here.
   */
  @state() _translations = useT9n<typeof T9nStrings>({name: "pdf-download"});

  //--------------------------------------------------------------------------
  //
  //  Properties (protected)
  //
  //--------------------------------------------------------------------------

  /** HTMLCalciteSelectElement: The html element for selecting buffer unit */
  protected _labelInfoElement = createRef<HTMLCalciteSelectElement>();

  /** intl: https://developers.arcgis.com/javascript/latest/api-reference/esri-intl.html */
  protected _intl: __esri.intl;

  //--------------------------------------------------------------------------
  //
  //  Watch handlers
  //
  //--------------------------------------------------------------------------

  /** Fetch translations when the locale is updated */
  private async localeWatchHandler(): Promise<void> {
    // to support url param and language switcher
    this.el.lang = this.locale;
    //await this._getTranslations();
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
  @method()
  async downloadCSV(webmap: __esri.Map, exportInfos: IExportInfos, removeDuplicates: boolean, addColumnTitle = true): Promise<void> {
    return downloadUtils.downloadCSV(
      webmap,
      exportInfos,
      true, // formatUsingLayerPopup
      removeDuplicates,
      addColumnTitle,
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
  @method()
  async downloadPDF(
    webmap: __esri.Map,
    exportInfos: IExportInfos,
    removeDuplicates = false,
    title = '',
    initialImageDataUrl = ''
  ): Promise<void> {
    const label = this._labelInfoElement.value ? this._labelInfoElement.value.selectedOption?.value : "";
    return downloadUtils.downloadPDF(
      webmap,
      exportInfos,
      label,
      removeDuplicates,
      title,
      initialImageDataUrl
    );
  }

  /** Called once just after the component is first connected to the DOM. */
  async load(): Promise<void> {
    //await this._getTranslations();
    await this._initModules();
  }

  /** Renders the component. */
  override render(): JsxNode {
    return <calcite-select disabled={this.disabled} label="" ref={this._labelInfoElement} />;
  }

  loaded(): void {
    // Render the options outside of Stencil's rendering so that it doesn't mangle RTL text with embedded LTR
    this._renderOptions();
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
  protected async _initModules(): Promise<void> {
    const [intl] = await loadModules(['esri/intl']);
    this._intl = intl;
  }

  /**
   * Gets the formatted pdf export size text
   *
   * @param labelInfo current user selected label info
   * @returns the pdf label as a string
   * @protected
   */
  protected _getLabelSizeText(labelInfo: any): string {
    const lNum = labelInfo.descriptionPDF.labelsPerPageDisplay;
    const lSize = '&lrm;' + (labelInfo.descriptionPDF.labelWidthDisplay as string) +
      ' x ' + (labelInfo.descriptionPDF.labelHeightDisplay as string) + '&rlm;';
    return this._translations.pdfLabel ?
      this._translations.pdfLabel.replace('{{n}}', lNum).replace('{{labelSize}}', lSize) : "";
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
  protected _renderOptions(): void {
    console.log("99999999999999999999A")
    const s: any = pdfLabelFormats;
    const sortedPdfIndo = (s.default || s).sort((a: any, b: any) => {
      const _a = parseInt(a.descriptionPDF.labelsPerPageDisplay, 10);
      const _b = parseInt(b.descriptionPDF.labelsPerPageDisplay, 10);
      return _a < _b ? -1 : _a > _b ? 1 : 0;
    });
    sortedPdfIndo.forEach((l: any, i: any) => {
      const option = document.createElement(
        // TODO: [MIGRATION] If this is dynamically creating a web component,
        // //please read the docs: https://qawebgis.esri.com/components/lumina/jsx#rendering-jsx-outside-the-component
        'calcite-option',
      ) as any;
      option.value = l;
      option.innerHTML = this._getLabelSizeText(l);
      if (this._labelInfoElement.value) {
        this._labelInfoElement.value.appendChild(option);
      }
      if (this.defaultNumLabelsPerPage ?
          parseInt(l.descriptionPDF.labelsPerPageDisplay, 10) === this.defaultNumLabelsPerPage : i === 0) {
        // Setting selected wasn't enough to trigger it being the 'selectedOption'
        option.selected = true;
      }
    });
  }
}
