/*!
 * Copyright 2022 Esri
 * Licensed under the Apache License, Version 2.0
 * http://www.apache.org/licenses/LICENSE-2.0
 */
'use strict';

Object.defineProperty(exports, '__esModule', { value: true });

const index = require('./index-af14245a.js');
const pciUtils = require('./pciUtils-f1adcf64.js');

const deductCalculatorCss = ":host{display:block;--calcite-label-margin-bottom:0}.label-display{display:block;padding-bottom:1rem}";
const DeductCalculatorStyle0 = deductCalculatorCss;

const DeductCalculator = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
        this.deductValueComplete = index.createEvent(this, "deductValueComplete", 7);
    }
    get el() { return index.getElement(this); }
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
    //--------------------------------------------------------------------------
    //
    //  Properties (protected)
    //
    //--------------------------------------------------------------------------
    /**
     * HTMLCalciteInputElement: The html element for setting the density value
     */
    _densityElement;
    /**
     * HTMLCalciteSelectElement: The html element for selecting the distress type
     * 1-19 based on values defined by ASTM standard
     */
    _typeElement;
    /**
     * HTMLCalciteSelectElement: The html element for selecting the distress severity
     * "H" | "M" | "L"
     */
    _severityElement;
    /**
     * string[]: Array of the distress types
     */
    _types = Object.keys(pciUtils.EDistressType).filter(k => !isNaN(Number(pciUtils.EDistressType[k])));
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
    /**
     * Emitted on demand when the user clicks to calculate the deduct value
     */
    deductValueComplete;
    //--------------------------------------------------------------------------
    //
    //  Functions (lifecycle)
    //
    //--------------------------------------------------------------------------
    /**
     * Renders the component.
     */
    render() {
        return (index.h(index.Host, { key: '09445d67e0cee8c3bbb964bcacb32777f1337232' }, index.h("div", { key: 'c48aa2169ffdebd1e28a891e237140d60f049e9d', class: "label-display" }, index.h("calcite-label", { key: '5eac677893a4091dcf3ea32975cae05c3cdeecb4', class: "label-display" }, "Density %", this._getDensityInput()), index.h("calcite-label", { key: '22fb547143ac1e3f3a52a9a957af0a648e2e2094', class: "label-display" }, "Type", this._getTypeInput()), index.h("calcite-label", { key: '8f30f5e4a2bcad5bda8da81ff6450c7af9d6aa74', class: "label-display" }, "Severity", this._getSeverityInput())), index.h("div", { key: '6e222858e52e17b76c6f5584ab9a4da914c3dae1' }, this._getCalculateInput())));
    }
    //--------------------------------------------------------------------------
    //
    //  Functions (protected)
    //
    //--------------------------------------------------------------------------
    /**
     * Render the density input
     *
     * @returns a node with a control to set the density number (float)
     *
     * @protected
     */
    _getDensityInput() {
        return (index.h("calcite-input", { max: 100, min: 0, ref: (el) => { this._densityElement = el; }, type: "number" }));
    }
    /**
     * Render the distress type input
     *
     * @returns a node with a control that shows the distress type name and value
     * for example ALLIGATOR_CRACKING (1)
     *
     * @protected
     */
    _getTypeInput() {
        return (index.h("calcite-select", { label: "", ref: (el) => { this._typeElement = el; } }, this._types.map((t, i) => index.h("calcite-option", { value: pciUtils.EDistressType[t].toString() }, `${t} (${i + 1})`))));
    }
    /**
     * Render the distress type input
     *
     * @returns a node with a control that shows the distress type name and value
     * for example ALLIGATOR_CRACKING (1)
     *
     * @protected
     */
    _getSeverityInput() {
        return (index.h("calcite-select", { label: "", ref: (el) => { this._severityElement = el; } }, index.h("calcite-option", { value: pciUtils.ESeverity.H }, "High"), index.h("calcite-option", { value: pciUtils.ESeverity.M }, "Medium"), index.h("calcite-option", { value: pciUtils.ESeverity.L }, "Low")));
    }
    /**
     * Render calculate deduct value button
     *
     * @returns a node with a control that calculates the deduct value
     *
     * @protected
     */
    _getCalculateInput() {
        return (index.h("calcite-button", { onClick: () => this._calculateDeduct(parseFloat(this._typeElement.value), this._severityElement.value, parseFloat(this._densityElement.value)) }, "Calculate Deduct Value"));
    }
    /**
     * Calculate the deduct value based on the user inputs using the ASTM methodology
     *
     * @param type distress type 1-19 based on ASTM
     * @param severity "H" | "M" | "L" high, med, low based on ASTM
     * @param density percent density of the distress type and severity based on total sample area
     *
     * @protected
     */
    _calculateDeduct(type, severity, density) {
        if (type && severity && !isNaN(density)) {
            const dv = pciUtils.calculateDeductValue(type.toString(), severity.toString(), density.toString(), true);
            this.deductValueComplete.emit(dv);
            alert(dv);
        }
        else {
            alert("Type, severity, and a density number are required");
        }
    }
};
DeductCalculator.style = DeductCalculatorStyle0;

exports.deduct_calculator = DeductCalculator;
