/** @license
 * Copyright 2024 Esri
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

import { Component, Element, Event, EventEmitter, Host, h, Method, Prop, State, Watch } from '@stencil/core';
import ConsentManager_T9n from "../../assets/t9n/consent-manager/resources.json";
import { getLocaleComponentStrings } from "../../utils/locale";
import { Telemetry } from "@esri/telemetry";
import { GoogleAnalytics } from '@esri/telemetry-google-analytics';
import { Amazon } from '@esri/telemetry-amazon';
import { IConsentResponse } from "../../utils/interfaces";

@Component({
  tag: 'consent-manager',
  styleUrl: 'consent-manager.css',
  shadow: true,
})
export class ConsentManager {
  //--------------------------------------------------------------------------
  //
  //  Host element access
  //
  //--------------------------------------------------------------------------

  @Element() el: HTMLConsentManagerElement;

  //--------------------------------------------------------------------------
  //
  //  Properties (public)
  //
  //--------------------------------------------------------------------------

  /**
   * string: The app id for the amazon tracking instance
   */
  @Prop() amazonAppId: string;

  /**
   * string: The app name for the amazon tracking instance
   */
  @Prop() amazonAppName: string;

  /**
   * string: The user pool id for the amazon tracking instance
   */
  @Prop() amazonUserPoolID: string;

  /**
   * string: The version for the amazon tracking instance
   */
  @Prop() amazonVersion: string;

  /**
   * string: The name to use for the variable stored in the browsers local storge that
   * will keep track of the users choice for consent
   */
  @Prop() firstUseVar!: string;

  /**
   * string: Locale to use for translation of stings in the UI
   */
  @Prop() locale: string;

  /**
   * string[]: Any ids for the analytics configured to receive events from the telemety instance
   */
  @Prop() measurementIds: string[];

  /**
   * esri/portal/Portal: https://developers.arcgis.com/javascript/latest/api-reference/esri-portal-Portal.html
   */
  @Prop() portal: __esri.Portal | undefined;

  //--------------------------------------------------------------------------
  //
  //  State (internal)
  //
  //--------------------------------------------------------------------------

  /**
   * boolean: When true the alert should be opened
   */
  @State() _open: boolean;

  /**
   * Contains the translations for this component.
   * All UI strings should be defined here.
   */
  @State() _translations: typeof ConsentManager_T9n;

  //--------------------------------------------------------------------------
  //
  //  Properties (protected)
  //
  //--------------------------------------------------------------------------

  /**
   * boolean: When true the telemetry instance has been loaded
   */
  protected _loaded = false;

  /**
   * Telemetry: The telemetry instance that can be used to log events by the consuming application
   * https://www.npmjs.com/package/@esri/telemetry
   */
  protected _telemetryInstance: Telemetry;

  //--------------------------------------------------------------------------
  //
  //  Watch handlers
  //
  //--------------------------------------------------------------------------

  /**
   * Fetch translations when the locale is updated
   */
  @Watch("locale")
  async localeWatchHandler(): Promise<void> {
    // to support url param and language switcher
    this.el.lang = this.locale;
    await this._getTranslations();
  }

  //--------------------------------------------------------------------------
  //
  //  Methods (public)
  //
  //--------------------------------------------------------------------------

  /**
   * Initialize and return the telemetry instance if consent has been granted
   */
  @Method()
  // eslint-disable-next-line @typescript-eslint/no-redundant-type-constituents
  async getInstance(): Promise<Telemetry | undefined> {
    if (localStorage.getItem(this.firstUseVar) === "true" || this.portal.eueiEnabled) {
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

  /**
   * Emitted on demand when the user accepts or denies consent
   */
  @Event() consentGranted: EventEmitter<IConsentResponse>;

  //--------------------------------------------------------------------------
  //
  //  Functions (lifecycle)
  //
  //--------------------------------------------------------------------------

  /**
   * StencilJS: Called once just after the component is first connected to the DOM.
   *
   * @returns Promise when complete
   */
  async componentWillLoad(): Promise<void> {
    await this._getTranslations();
    this._open = localStorage.getItem(this.firstUseVar) === null;
  }

  /**
   * Renders the component.
   */
  render() {
    return (
      <Host>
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
      </Host>
    );
  }

  /**
   * Called once after the component is loaded
   *
   * @returns Promise when complete
   */
  async componentDidLoad(): Promise<void> {
    this.consentGranted.emit({
      granted: localStorage.getItem(this.firstUseVar) === "true"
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
        plugins: [],
        portal: this.portal
      };
      if (this.measurementIds?.length > 0) {
        // see https://devtopia.esri.com/WebGIS/arcgis-telemetry.js/blob/master/packages/telemetry-google-analytics/README.md for options
        const googleAnalyticsTracker = new GoogleAnalytics({
          measurementIds: this.measurementIds
        });
        options.plugins.push(googleAnalyticsTracker);
      }
      if (this.amazonUserPoolID) {
        // see https://devtopia.esri.com/WebGIS/arcgis-telemetry.js/tree/master/packages/telemetry-amazon/README.md for options
        const amazonTracker = new Amazon({
          userPoolID: this.amazonUserPoolID,
          app: {
            name: this.amazonAppName,
            id: this.amazonAppId,
            version: this.amazonVersion
          }
        });
        options.plugins.push(amazonTracker);
      }
      this._telemetryInstance = new Telemetry(options);
      await this._telemetryInstance.init();
      this._loaded = true;
    }
  }

  /**
   * Set the open prop to false when the alert is closed
   */
  protected _alertClosed(): void {
    this._open = false;
    if (localStorage.getItem(this.firstUseVar) !== "true") {
      localStorage.setItem(this.firstUseVar, "false");
    }
  }

  /**
   * Store the users granting of consent
   *
   * @protected
   */
  protected _accept(): void {
    localStorage.setItem(this.firstUseVar, "true");
    this.consentGranted.emit({
      granted: true
    });
    this._open = false;
  }

  /**
   * Fetches the component's translations
   *
   * @returns Promise when complete
   * @protected
   */
  protected async _getTranslations(): Promise<void> {
    const messages = await getLocaleComponentStrings(this.el);
    this._translations = messages[0] as typeof ConsentManager_T9n;
  }

}
