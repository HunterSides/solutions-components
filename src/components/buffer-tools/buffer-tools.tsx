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

import { loadModules } from '../../utils/loadModules';
import type T9nStrings from './assets/t9n/messages.en.json';
import { DistanceUnit, IValueChange } from '../../utils/interfaces';
import { useT9n } from '../../controllers/useT9n';
import { PropertyValues } from 'lit';
import { createRef } from 'lit-html/directives/ref.js';
import {
  LitElement,
  property,
  createEvent,
  Fragment,
  h,
  method,
  state,
  JsxNode,
} from '@arcgis/lumina';
import { styles } from './buffer-tools.css';

declare global {
  interface DeclareElements {
    'buffer-tools': BufferTools;
  }
}

export class BufferTools extends LitElement {

  static override styles = styles;

  /** TODO: [MIGRATION] Consider inlining some of the watch functions called inside of this method to reduce boilerplate code */
  override willUpdate(changes: PropertyValues<this>): void {
    /* TODO: [MIGRATION] First time Lit calls willUpdate(), changes will include not just properties provided by the user,
    but also any default values your component set.
    To account for this semantics change, the checks for (this.hasUpdated || value != defaultValue) was added in this method
    Please refactor your code to reduce the need for this check.
    Docs: https://qawebgis.esri.com/components/lumina/transition-from-stencil#watching-for-property-changes */
    if (changes.has('geometries') && (this.hasUpdated || this.geometries?.length > 0)) {
      this.geometriesWatchHandler();
    }

    if (changes.has('disabled') && (this.hasUpdated || this.disabled !== false)) {
      this.disabledWatchHandler();
    }

    if (changes.has('locale')) {
      this.localeWatchHandler();
    }

    if (changes.has('_translations')) {
      void this._defineTranslations()
    }
  }

  //--------------------------------------------------------------------------
  //
  //  Properties (public)
  //
  //--------------------------------------------------------------------------

  /** string: The appearance of display. Can be a "slider" or "text" inputs for distance/value */
  @property() appearance: 'slider' | 'text' = 'text';

  /** number: The distance used for buffer */
  @property() distance = 0;

  /** esri/geometry/Geometry: https://developers.arcgis.com/javascript/latest/api-reference/esri-geometry-Geometry.html */
  @property() geometries: __esri.Geometry[] = [];

  /** string: Locale to use for translation of stings in the UI */
  @property() locale: string;

  /** number: The component's maximum selectable value. */
  @property() max: number;

  /** number: The component's minimum selectable value. */
  @property() min = 0;

  /** number: Displays tick marks on the number line at a specified interval. */
  @property() sliderTicks = 10;

  /** boolean: option to control if buffer results should be unioned */
  @property() unionResults = true;

  /** DistanceUnit: "feet"|"meters"|"miles"|"kilometers" */
  @property() unit: DistanceUnit = 'meters';

  @property() disabled = false;

  //--------------------------------------------------------------------------
  //
  //  State (internal)
  //
  //--------------------------------------------------------------------------

  /**
   * Contains the translations for this component.
   * All UI strings should be defined here.
   */
  @state() _translations = useT9n<typeof T9nStrings>({name: "buffer-tools"});

  /** Key Value pair: Lookup hash for translated units */
  @state() _units: { [key: string]: string };

  //--------------------------------------------------------------------------
  //
  //  Properties (protected)
  //
  //--------------------------------------------------------------------------

  // https://developers.arcgis.com/javascript/latest/api-reference/esri-geometry-operators-geodesicBufferOperator.html
  protected _geodesicBufferOperator: __esri.geodesicBufferOperator;

  // https://developers.arcgis.com/javascript/latest/api-reference/esri-geometry-operators-bufferOperator.html
  protected _bufferOperator: __esri.bufferOperator;

  /** Timeout: https://nodejs.org/en/docs/guides/timers-in-node/ */
  protected _bufferTimeout: NodeJS.Timeout;

  /** HTMLCalciteSelectElement: The html element for selecting buffer unit */
  protected _unitElement = createRef<HTMLCalciteSelectElement>();

  //--------------------------------------------------------------------------
  //
  //  Watch handlers
  //
  //--------------------------------------------------------------------------

  /**
   * Called each time the geometries prop is changed.
   * Buffer each of the geometries.
   */
  private geometriesWatchHandler(): void {
    this._buffer();
  }

  /**
   * Called each time the disabled prop is changed.
   * Buffer each of the geometries.
   */
  private disabledWatchHandler(): void {
    this._buffer();
  }

  /** Fetch translations when the locale is updated */
  private async localeWatchHandler(): Promise<void> {
    // to support url param and language switcher
    this.el.lang = this.locale;
  }

  //--------------------------------------------------------------------------
  //
  //  Methods (public)
  //
  //--------------------------------------------------------------------------

  /**
   * Get the translated unit for display
   *
   * @returns Promise resolving with the translated unit
   */
  @method()
  async getTranslatedUnit(unit: string): Promise<string> {
    if (!this._units) {
      await this._defineTranslations();
    }
    return this._units[unit];
  }

  //--------------------------------------------------------------------------
  //
  //  Events (public)
  //
  //--------------------------------------------------------------------------

  /** Emitted on demand when a buffer is generated. */
  bufferComplete = createEvent<__esri.Polygon | __esri.Polygon[] | undefined>();

  /** Emitted on demand when the distance value changes */
  distanceChanged = createEvent<IValueChange>();

  /** Emitted on demand when the unit changes */
  unitChanged = createEvent<IValueChange>();

  /**
   * Called once just after the component is first connected to the DOM.
   *
   * @returns Promise when complete
   */
  async load(): Promise<void> {
    await this._initModules();
  }

  /** Renders the component. */
  override render(): JsxNode {
    return <>{this.appearance === 'text' ? this._getTextBoxDisplay() : this._getSliderDisplay()}</>;
  }

  //--------------------------------------------------------------------------
  //
  //  Functions (protected)
  //
  //--------------------------------------------------------------------------

  /**
   * Loads translations and defines unit names using those translations.
   *
   * @returns Promise resolving when function is done
   * @protected
   */
  protected async _defineTranslations(): Promise<void> {
    this._units = {
      feet: this._translations.feet || "",
      meters: this._translations.meters || "",
      miles: this._translations.miles || "",
      kilometers: this._translations.kilometers || "",
    };
  }

  /**
   * Load esri javascript api modules
   *
   * @returns Promise resolving when function is done
   * @protected
   */
  protected async _initModules(): Promise<void> {
    const [geodesicBufferOperator, bufferOperator] = await loadModules([
      'esri/geometry/operators/geodesicBufferOperator',
      'esri/geometry/operators/bufferOperator'
    ]);
    this._geodesicBufferOperator = geodesicBufferOperator;
    this._bufferOperator = bufferOperator;
  }

  /**
   * Gets the nodes for each of the possible distance units
   *
   * @returns An array of option nodes
   * @protected
   */
  protected _getUnits(): JsxNode {
    return Object.keys(this._units).map(u => {
      return <calcite-option label={this._units[u]} selected={this.unit === u} value={u} />;
    });
  }

  /**
   * Store the user defined distance value and create a buffer
   *
   * @param event the event from the calcite input control
   * @protected
   */
  protected _setDistance(event: CustomEvent): void {
    const v = parseInt((event.target as HTMLCalciteInputElement).value, 10);
    if (this.distance !== v && v >= this.min) {
      this.distanceChanged.emit({
        oldValue: this.distance,
        newValue: v,
      });
      this.distance = v;
      if (this.distance > 0) {
        this._buffer();
      } else {
        this.bufferComplete.emit(undefined);
      }
    }
  }

  /**
   * Store the user defined unit value and create a buffer
   *
   * @protected
   */
  protected _setUnit(unit: DistanceUnit): void {
    this.unitChanged.emit({
      oldValue: this.unit,
      newValue: unit,
    });
    this.unit = unit;
    this._buffer();
  }

  /**
   * Create buffer geometry based on the user defined unit and distance
   *
   * @protected
   */
  protected _buffer(): void {
    if (!this.disabled) {
      if (this._bufferTimeout) {
        clearTimeout(this._bufferTimeout);
      }

      this._bufferTimeout = setTimeout(async () => {
        //const unit = this.
        if (this.geometries?.length > 0 && this.unit && this.distance > 0) {
          if (!this._geodesicBufferOperator.isLoaded()) {
            await this._geodesicBufferOperator.load();
          }
          const geom = this.geometries[0];
          const sr = geom.spatialReference;

          //TODO update to _geodesicBufferOperator
          const geoms: any = this.geometries;
          const buffer =
            sr.isWGS84 || sr.isWebMercator
              ? this._geodesicBufferOperator.executeMany(
                geoms, [this.distance], { union: this.unionResults, unit: this.unit }
              ) : this._bufferOperator.executeMany(geoms, [this.distance], { unit: this.unit, union: this.unionResults});
          this.bufferComplete.emit(buffer);
        }
      }, 400);
    } else {
      this.bufferComplete.emit(undefined);
    }
  }

  /**
   * Render distance and unit as calcite input and select controls
   * This option will be used when the "appearance" prop is set to "text"
   *
   * @returns a node with the supporting controls
   * @protected
   */
  protected _getTextBoxDisplay(): JsxNode {
    return (
      <div class="c-container">
        <calcite-input
          class="padding-end-1 w-50"
          max={this.max && this.max > 0 ? this.max : undefined}
          min={this.min}
          numberButtonType="vertical"
          oncalciteInputInput={this._setDistance}
          placeholder="0"
          type="number"
          value={this.distance ? this.distance.toString() : undefined}
        />
        <calcite-select
          class="flex-1 w-50"
          label="label"
          oncalciteSelectChange={
            () => {
              if (this._unitElement?.value) {
                this._setUnit(this._unitElement?.value.value as DistanceUnit)
              }
            }
          }
          ref={this._unitElement}>
          {this._getUnits()}
        </calcite-select>
      </div>
    );
  }

  /**
   * Render distance control as a slider
   * This option will be used when the "appearance" prop is set to "slider"
   *
   * @returns a node with the supporting control
   * @protected
   */
  protected _getSliderDisplay(): JsxNode {
    return (
      <div>
        <calcite-slider
          labelHandles={true}
          max={this.max && this.max > 0 ? this.max : undefined}
          min={this.min}
          ticks={this.sliderTicks}
        />
      </div>
    );
  }

  // TODO
  // Need to test if we can update _translations on events!!
  // protected updateMessages(component: any, messages: unknown[], messageOverrides: unknown) {
  //   component.messages = messages[0];
  //   if (messageOverrides) {
  //     component.messages = {
  //       ...component.messages,
  //       ...messageOverrides,
  //     };
  //   }
  // }

  // function handleOnLocaleChange(component: any, messageOverrides: unknown) {
  //   return async (locale: string) => {
  //     const localeToUse = await calculateLocale(locale);
  //     const messages = await getLocaleComponentStrings(component.el, localeToUse);
  //     updateMessages(component, messages, messageOverrides);
  //   };
  // }

  /**
   * Provides access to protected methods for unit testing.
   *
   * @param methodName Name of protected method to run
   * @param arg1 First argument to forward to method, e.g., for "_setDistance", `CustomEvent`
   * @returns
   */
  protected _testAccess(methodName: string, arg1?: any): any {
    switch (methodName) {
      case '_setUnit':
        return this._setUnit(arg1);
      case '_setDistance':
        return this._setDistance(arg1);
    }
    return null;
  }
}
