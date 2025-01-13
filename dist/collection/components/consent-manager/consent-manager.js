/*!
 * Copyright 2022 Esri
 * Licensed under the Apache License, Version 2.0
 * http://www.apache.org/licenses/LICENSE-2.0
 */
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
import { Host, h } from "@stencil/core";
import { getLocaleComponentStrings } from "../../utils/locale";
import { Telemetry } from "@esri/telemetry";
import { GoogleAnalytics } from "@esri/telemetry-google-analytics";
import { Amazon } from "@esri/telemetry-amazon";
export class ConsentManager {
    constructor() {
        this.amazonAppId = undefined;
        this.amazonAppName = undefined;
        this.amazonUserPoolID = undefined;
        this.amazonVersion = undefined;
        this.firstUseVar = undefined;
        this.locale = undefined;
        this.measurementIds = undefined;
        this.portal = undefined;
        this._open = undefined;
        this._translations = undefined;
    }
    //--------------------------------------------------------------------------
    //
    //  Host element access
    //
    //--------------------------------------------------------------------------
    el;
    //--------------------------------------------------------------------------
    //
    //  Properties (protected)
    //
    //--------------------------------------------------------------------------
    /**
     * boolean: When true the telemetry instance has been loaded
     */
    _loaded = false;
    /**
     * Telemetry: The telemetry instance that can be used to log events by the consuming application
     * https://www.npmjs.com/package/@esri/telemetry
     */
    _telemetryInstance;
    //--------------------------------------------------------------------------
    //
    //  Watch handlers
    //
    //--------------------------------------------------------------------------
    /**
     * Fetch translations when the locale is updated
     */
    async localeWatchHandler() {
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
    // eslint-disable-next-line @typescript-eslint/no-redundant-type-constituents
    async getInstance() {
        if (localStorage.getItem(this.firstUseVar) === "true" || this.portal.eueiEnabled) {
            await this._init();
            return this._telemetryInstance;
        }
        else {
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
    consentGranted;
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
    async componentWillLoad() {
        await this._getTranslations();
        this._open = localStorage.getItem(this.firstUseVar) === null;
    }
    /**
     * Renders the component.
     */
    render() {
        return (h(Host, { key: '4443b1be43831091773f5103c00dcb6ca1afeda1' }, h("calcite-alert", { key: 'cb5a4981908422979ad684be6605fefac6c2655d', kind: "brand", label: this._translations.trackingAlertLabel, onCalciteAlertClose: () => this._alertClosed(), open: this._open }, h("div", { key: 'c1623351bfac6185c500d8bf8f397a7f70a13aa0', slot: "message" }, this._translations.message), h("calcite-button", { key: '180a7e6c9f893827304bd94373b3542a0f535028', alignment: "center", appearance: "solid", kind: "brand", onClick: () => this._accept(), scale: "m", slot: "actions-end", style: { margin: "auto" }, type: "button" }, this._translations.accept))));
    }
    /**
     * Called once after the component is loaded
     *
     * @returns Promise when complete
     */
    async componentDidLoad() {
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
    async _init() {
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
    _alertClosed() {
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
    _accept() {
        this._open = false;
        localStorage.setItem(this.firstUseVar, "true");
        this.consentGranted.emit({
            granted: true
        });
    }
    /**
     * Fetches the component's translations
     *
     * @returns Promise when complete
     * @protected
     */
    async _getTranslations() {
        const messages = await getLocaleComponentStrings(this.el);
        this._translations = messages[0];
    }
    static get is() { return "consent-manager"; }
    static get encapsulation() { return "shadow"; }
    static get originalStyleUrls() {
        return {
            "$": ["consent-manager.css"]
        };
    }
    static get styleUrls() {
        return {
            "$": ["consent-manager.css"]
        };
    }
    static get properties() {
        return {
            "amazonAppId": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "string: The app id for the amazon tracking instance"
                },
                "getter": false,
                "setter": false,
                "attribute": "amazon-app-id",
                "reflect": false
            },
            "amazonAppName": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "string: The app name for the amazon tracking instance"
                },
                "getter": false,
                "setter": false,
                "attribute": "amazon-app-name",
                "reflect": false
            },
            "amazonUserPoolID": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "string: The user pool id for the amazon tracking instance"
                },
                "getter": false,
                "setter": false,
                "attribute": "amazon-user-pool-i-d",
                "reflect": false
            },
            "amazonVersion": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "string: The version for the amazon tracking instance"
                },
                "getter": false,
                "setter": false,
                "attribute": "amazon-version",
                "reflect": false
            },
            "firstUseVar": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": true,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "string: The name to use for the variable stored in the browsers local storge that\r\nwill keep track of the users choice for consent"
                },
                "getter": false,
                "setter": false,
                "attribute": "first-use-var",
                "reflect": false
            },
            "locale": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "string: Locale to use for translation of stings in the UI"
                },
                "getter": false,
                "setter": false,
                "attribute": "locale",
                "reflect": false
            },
            "measurementIds": {
                "type": "unknown",
                "mutable": false,
                "complexType": {
                    "original": "string[]",
                    "resolved": "string[]",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "string[]: Any ids for the analytics configured to receive events from the telemety instance"
                },
                "getter": false,
                "setter": false
            },
            "portal": {
                "type": "unknown",
                "mutable": false,
                "complexType": {
                    "original": "__esri.Portal | undefined",
                    "resolved": "Portal",
                    "references": {
                        "___esri": {
                            "location": "global",
                            "id": "global::___esri"
                        }
                    }
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "esri/portal/Portal: https://developers.arcgis.com/javascript/latest/api-reference/esri-portal-Portal.html"
                },
                "getter": false,
                "setter": false
            }
        };
    }
    static get states() {
        return {
            "_open": {},
            "_translations": {}
        };
    }
    static get events() {
        return [{
                "method": "consentGranted",
                "name": "consentGranted",
                "bubbles": true,
                "cancelable": true,
                "composed": true,
                "docs": {
                    "tags": [],
                    "text": "Emitted on demand when the user accepts or denies consent"
                },
                "complexType": {
                    "original": "IConsentResponse",
                    "resolved": "IConsentResponse",
                    "references": {
                        "IConsentResponse": {
                            "location": "import",
                            "path": "../../utils/interfaces",
                            "id": "src/utils/interfaces.ts::IConsentResponse"
                        }
                    }
                }
            }];
    }
    static get methods() {
        return {
            "getInstance": {
                "complexType": {
                    "signature": "() => Promise<Telemetry | undefined>",
                    "parameters": [],
                    "references": {
                        "Promise": {
                            "location": "global",
                            "id": "global::Promise"
                        },
                        "Telemetry": {
                            "location": "global",
                            "id": "global::Telemetry"
                        }
                    },
                    "return": "Promise<any>"
                },
                "docs": {
                    "text": "Initialize and return the telemetry instance if consent has been granted",
                    "tags": []
                }
            }
        };
    }
    static get elementRef() { return "el"; }
    static get watchers() {
        return [{
                "propName": "locale",
                "methodName": "localeWatchHandler"
            }];
    }
}
