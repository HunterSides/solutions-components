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

// This is a demo component for internal use only.
// It may eventually live somewhere else and doesn't really need to be a component.
// The main code will be whats in the supporting util file...it will be used by a survey123 form.
// It has been requested that we have a simple way to demo and test the functionality.
// I am putting here now just to keep together with other current work.

import { calculatePCI } from '../../utils/pciUtils';
import { createRef } from 'lit-html/directives/ref.js';
import {
  LitElement,
  Fragment,
  h,
  state,
  JsxNode,
} from '@arcgis/lumina';
import { styles } from './pci-calculator.css';

declare global {
  interface DeclareElements {
    'pci-calculator': PciCalculator;
  }
}

export class PciCalculator extends LitElement {

  static override styles = styles;

  //--------------------------------------------------------------------------
  //
  //  Properties (public)
  //
  //--------------------------------------------------------------------------

  //--------------------------------------------------------------------------
  //
  //  State (internal)
  //
  //--------------------------------------------------------------------------

  /** Boolean: Show/Hide the calculate deduct value UI */
  @state() showAddDeduct = false;

  //--------------------------------------------------------------------------
  //
  //  Properties (protected)
  //
  //--------------------------------------------------------------------------

  /** HTMLCalciteInputElement: The html element for setting deduct values */
  protected _deductValuesElement = createRef<HTMLCalciteInputElement>();

  //--------------------------------------------------------------------------
  //
  //  Watch handlers
  //
  //--------------------------------------------------------------------------

  //--------------------------------------------------------------------------
  //
  //  Methods (public)
  //
  //--------------------------------------------------------------------------

  //--------------------------------------------------------------------------
  //
  //  Events (public)
  //
  //--------------------------------------------------------------------------

  //--------------------------------------------------------------------------
  //
  //  Functions (lifecycle)
  //
  //--------------------------------------------------------------------------

  /** Renders the component. */
  override render(): JsxNode {
    const pciClass = !this.showAddDeduct ? 'display-grid' : 'display-none';
    const deductClass = this.showAddDeduct ? 'position-relative' : 'display-none';

    return (
      <>
        {/* PCI */}
        <div class={pciClass}>
          <div class="label-display">
            <calcite-label class="label-display">
              Enter comma delimited deduct values
              {this._getDeductValuesInput()}
            </calcite-label>
          </div>
          <div>{this._getCalculateButton()}</div>
        </div>
        {/* Deduct */}
        <div class={deductClass}>
          <div class="position-right">
            <calcite-action
              appearance="transparent"
              class="float-end"
              icon="x"
              onClick={() => this._toggleShowAddDeduct()}
              scale="s"
              text=""
            />
          </div>
          <deduct-calculator
            class="display-grid padding-top-1"
            ondeductValueComplete={this._addDeductValue}
          />
        </div>
      </>
    );
  }

  //--------------------------------------------------------------------------
  //
  //  Functions (protected)
  //
  //--------------------------------------------------------------------------

  /**
   * Load the calculate deduct values calculate UI
   *
   * @returns calculate deduct value UI node
   * @protected
   */
  protected _getDeductValuesInput(): JsxNode {
    return (
      <div class="display-flex">
        <calcite-input
          class="main-input"
          ref={this._deductValuesElement}
        />
        <calcite-action
          appearance="transparent"
          icon="plus-circle"
          onClick={() => this._toggleShowAddDeduct()}
          scale="s"
          text=""
        />
      </div>
    );
  }

  /**
   * Add the calculate PCI button
   *
   * @returns calculate PCI button
   * @protected
   */
  protected _getCalculateButton(): JsxNode {
    return this._deductValuesElement.value ? (
      <calcite-button onClick={() => this._calculatePCI(this._deductValuesElement?.value?.value || "")}>
        Calculate PCI
      </calcite-button>
    ): undefined;
  }

  /**
   * Toggle the value that controls show/hide of the deduct value UI
   *
   * @protected
   */
  protected _toggleShowAddDeduct(): void {
    this.showAddDeduct = !this.showAddDeduct;
  }

  /**
   * Hide the calculate deduct value UI and add the newly calculated value
   *
   * @param event the event from the calculate deduct value control
   * @protected
   */
  protected _addDeductValue(evt: CustomEvent): void {
    this._toggleShowAddDeduct();
    if (this._deductValuesElement.value) {
    this._deductValuesElement.value.value += Math.abs(parseFloat(this._deductValuesElement.value.value)) > 0 ?
      `,${evt.detail}` : evt.detail;
    }
  }

  /**
   * Calculate the PCI value based on the ASTM methodology
   *
   * @param deductValuesString string with comma delimited numbers
   * Survery123 does not accept array type arguments for passing to scripts.
   * The string will be parsed within the script that will be consumed by Survey123
   * @protected
   */
  protected _calculatePCI(deductValuesString: string): void {
    const pci = calculatePCI(deductValuesString, true);
    const rating = pci <= 10 ? 'Failed' : pci <= 25 ? 'Serious' : pci <= 40 ?
      'Very Poor' : pci <= 55 ? 'Poor' : pci <= 70 ? 'Fair' : pci <= 85 ? 'Satisfactory' : 'Good';

    console.log(`PCI: ${pci}`);
    console.log(`Rating: ${rating}`);
    alert('See debug console for results');
  }
}
