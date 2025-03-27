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

import type T9nStrings from './assets/t9n/messages.en.json';
// import { Telemetry } from '@esri/telemetry';
import { GoogleAnalytics } from '@esri/telemetry-google-analytics';
// import { Amazon } from '@esri/telemetry-amazon';
import { IConsentResponse } from '../../utils/interfaces';
import { useT9n } from '../../controllers/useT9n';
import { PropertyValues } from 'lit';
import {
  LitElement,
  property,
  createEvent,
  Fragment,
  method,
  state,
  JsxNode,
} from '@arcgis/lumina';
import { styles } from './consent-manager.css';

declare global {
  interface DeclareElements {
    'consent-manager': ConsentManager;
  }
}

export class ConsentManager extends LitElement {

  //--------------------------------------------------------------------------
  //
  //  Properties (public)
  //
  //--------------------------------------------------------------------------

  /** string: The app id for the amazon tracking instance */
  @property() amazonAppId: string;

  /** string: The app name for the amazon tracking instance */
  @property() amazonAppName: string;

  /** string: The user pool id for the amazon tracking instance */
  @property() amazonUserPoolID: string;

  /** string: The version for the amazon tracking instance */
  @property() amazonVersion: string;

  /**
   * string: The name to use for the variable stored in the browsers local storge that
   * will keep track of the users choice for consent
   * TODO: [MIGRATION] This property was marked as required in your Stencil component. If you didn't mean it to be required, feel free to remove `@required` tag.
   * Otherwise, read the documentation about required properties: https://qawebgis.esri.com/components/lumina/properties#string-properties
   *
   * @required
   */
  @property() firstUseVar: string;

  /** string: Locale to use for translation of stings in the UI */
  @property() locale: string;

  /** string[]: Any ids for the analytics configured to receive events from the telemety instance */
  @property() measurementIds: string[];

  /** esri/portal/Portal: https://developers.arcgis.com/javascript/latest/api-reference/esri-portal-Portal.html */
  @property() portal: __esri.Portal | undefined;

  //--------------------------------------------------------------------------
  //
  //  State (internal)
  //
  //--------------------------------------------------------------------------

  /** boolean: When true the alert should be opened */
  @state() _open: boolean;

  /**
   * Contains the translations for this component.
   * All UI strings should be defined here.
   */
  @state() _translations = useT9n<typeof T9nStrings>({name: "consent-manager"});

  //--------------------------------------------------------------------------
  //
  //  Properties (protected)
  //
  //--------------------------------------------------------------------------

  /** boolean: When true the telemetry instance has been loaded */
  protected _loaded = false;

  /**
   * Telemetry: The telemetry instance that can be used to log events by the consuming application
   * https://www.npmjs.com/package/@esri/telemetry
   */
  // TODO need to figure out the import
  //protected _telemetryInstance: Telemetry;
  protected _telemetryInstance: any;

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

  /** Initialize and return the telemetry instance if consent has been granted */
  @method()
  // eslint-disable-next-line @typescript-eslint/no-redundant-type-constituents
  // todo import issue
  //async getInstance(): Promise<Telemetry | undefined> {
  async getInstance(): Promise<any | undefined> {
    if (localStorage.getItem(this.firstUseVar) === 'true' || this.portal?.eueiEnabled) {
      await this._init();
      return this._telemetryInstance;
    } else {
      return undefined;
    }
  }

  //--------------------------------------------------------------------------
  //
  //  Events (public)
  //
  //--------------------------------------------------------------------------

  /** Emitted on demand when the user accepts or denies consent */
  consentGranted = createEvent<IConsentResponse>();

  /**
   * StencilJS: Called once just after the component is first connected to the DOM.
   *
   * @returns Promise when complete
   */
  async load(): Promise<void> {
    //await this._getTranslations();
    this._open = localStorage.getItem(this.firstUseVar) === null;
  }

  /** Renders the component. */
  override render(): JsxNode {
    return (
      <>
        {/* Not using for now...will just rely on the orgs euei setting. */}
        {/* Retaining this code for future use though. */}
        {/* <calcite-alert
                kind="brand"
                label={this._translations.trackingAlertLabel}
                onCalciteAlertClose={() => this._alertClosed()}
                open={this._open}
              >
                <div slot="message">
                  {this._translations.message}
                </div>
                <calcite-button
                  alignment="center"
                  appearance="solid"
                  kind="brand"
                  onClick={() => this._accept()}
                  scale="m"
                  slot="actions-end"
                  style={{margin: "auto"}}
                  type="button"
                >
                  {this._translations.accept}
                </calcite-button>
              </calcite-alert> */}
      </>
    );
  }

  /**
   * Called once after the component is loaded
   *
   * @returns Promise when complete
   */
  loaded(): void {
    this.consentGranted.emit({
      granted: localStorage.getItem(this.firstUseVar) === 'true',
    });
  }

  //--------------------------------------------------------------------------
  //
  //  Functions (protected)
  //
  //--------------------------------------------------------------------------

  /**
   * Fetches the component's translations
   *
   * @returns Promise when complete
   * @protected
   */
  protected async _init(): Promise<void> {
    if (!this._loaded) {
      const options = {
        plugins: [] as any[],
        portal: this.portal,
      };
      if (this.measurementIds?.length > 0) {
        // see https://devtopia.esri.com/WebGIS/arcgis-telemetry.js/blob/master/packages/telemetry-google-analytics/README.md for options
        const googleAnalyticsTracker = new GoogleAnalytics({
          measurementIds: this.measurementIds,
        });
        options.plugins.push(googleAnalyticsTracker);
      }
      if (this.amazonUserPoolID) {
        // see https://devtopia.esri.com/WebGIS/arcgis-telemetry.js/tree/master/packages/telemetry-amazon/README.md for options
        // todo import issue
        // const amazonTracker = new Amazon({
        //   userPoolID: this.amazonUserPoolID,
        //   app: {
        //     name: this.amazonAppName,
        //     id: this.amazonAppId,
        //     version: this.amazonVersion,
        //   },
        // });
        // options.plugins.push(amazonTracker);
      }
      // this._telemetryInstance = new Telemetry(options);
      // await this._telemetryInstance.init();
      this._loaded = true;
    }
  }

  /** Set the open prop to false when the alert is closed */
  protected _alertClosed(): void {
    this._open = false;
    if (localStorage.getItem(this.firstUseVar) !== 'true') {
      localStorage.setItem(this.firstUseVar, 'false');
    }
  }

  /**
   * Store the users granting of consent
   *
   * @protected
   */
  protected _accept(): void {
    localStorage.setItem(this.firstUseVar, 'true');
    this.consentGranted.emit({
      granted: true,
    });
    this._open = false;
  }

  /**
   * Fetches the component's translations
   *
   * @returns Promise when complete
   * @protected
   */
  // protected async _getTranslations(): Promise<void> {
  //   const messages = await getLocaleComponentStrings(this.el);
  //   this._translations = messages[0] as typeof ConsentManager_T9n;
  // }

  static override styles = styles;

  /** TODO: [MIGRATION] Consider inlining some of the watch functions called inside of this method to reduce boilerplate code */
  override willUpdate(changes: PropertyValues<this>): void {
    if (changes.has('locale')) {
      this.localeWatchHandler();
    }
  }
}
