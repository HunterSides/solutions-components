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
export class SolutionItemAccordion {
    //--------------------------------------------------------------------------
    //
    //  Host element access
    //
    //--------------------------------------------------------------------------
    el;
    //--------------------------------------------------------------------------
    //
    //  Properties (public)
    //
    //--------------------------------------------------------------------------
    /**
     * string: Locale to use for translation of stings in the UI
     */
    locale;
    /**
     * Specifies the selection mode of the item-type lists used in the component, where:
     *   "multiple" allows any number of selections,
     *   "single" allows only one selection,
     *   "single-persist" allows one selection and prevents de-selection, and
     *   "none" does not allow any selections (default)
     */
    listSelectionMode = "none";
    /**
     * ITemplateInfo[]: Collection of template infos
     */
    templateInfos = [];
    //--------------------------------------------------------------------------
    //
    //  State (internal)
    //
    //--------------------------------------------------------------------------
    /**
     * ITemplateInfo[]: Collection of sorted template infos
     */
    _sortedTemplateInfos = [];
    /**
     * Contains the translations for this component.
     * All UI strings should be defined here.
     */
    _translations;
    //--------------------------------------------------------------------------
    //
    //  Properties (protected)
    //
    //--------------------------------------------------------------------------
    /**
     * string[]: The order we should sort templates based on
     */
    _sortOrder = [
        "Hub Site Application",
        "Hub Page",
        "Web Experience",
        "Instant App",
        "Web Mapping Application",
        "Dashboard",
        "StoryMap",
        "Form",
        "QuickCapture Project",
        "Workflow",
        "Big Data Analytic (hosted)",
        "Real Time Analytic (hosted)",
        "Feed (hosted)",
        "Tool",
        "Notebook",
        "Data Pipeline",
        "Project Package",
        "Desktop Application Template",
        "TypeNotFound",
        "Web Map",
        "Web Scene",
        "Feature Layer (hosted, view)",
        "Feature Layer (hosted)",
        "Table (hosted, view)",
        "Table (hosted)",
        "Tile Layer",
        "CSV",
        "Microsoft Excel",
        "Microsoft Word",
        "Report Template",
        "Rule Package",
        "Group"
    ];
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
    async templateInfosWatchHandler() {
        this._sortedTemplateInfos = this._sortTemplates();
    }
    //--------------------------------------------------------------------------
    //
    //  Methods (public)
    //
    //--------------------------------------------------------------------------
    /**
     * Deselects all items in the accordion and closes the accordion item containing it.
     * Only applies when selectionMode is "single" or "single-persist".
     */
    async deselectAll() {
        if (this.listSelectionMode === "single" || this.listSelectionMode === "single-persist") {
            const items = this.el.shadowRoot.querySelectorAll("calcite-list-item");
            items.forEach(item => {
                if (item.selected) {
                    item.selected = false;
                    item.parentElement.parentElement.expanded = false;
                }
            });
        }
    }
    /**
     * Selects an item in the accordion and expands the accordion item containing it.
     * Only applies when selectionMode is "single" or "single-persist".
     *
     * @param id the id of the item to select
     */
    async selectItem(id) {
        if (this.listSelectionMode === "single" || this.listSelectionMode === "single-persist") {
            const items = this.el.shadowRoot.querySelectorAll("calcite-list-item");
            items.forEach(item => {
                if (item.id === id) {
                    item.selected = true;
                    item.parentElement.parentElement.expanded = true;
                }
            });
        }
    }
    //--------------------------------------------------------------------------
    //
    //  Events (public)
    //
    //--------------------------------------------------------------------------
    solutionItemHover;
    solutionItemSelect;
    solutionTypeHover;
    //--------------------------------------------------------------------------
    //
    //  Functions (lifecycle)
    //
    //--------------------------------------------------------------------------
    /**
     * StencilJS: Called once just after the component is first connected to the DOM.
     */
    async componentWillLoad() {
        this._sortedTemplateInfos = this._sortTemplates();
        await this._getTranslations();
    }
    /**
     * Renders the component.
     */
    render() {
        return (h(Host, { key: '23845e68bd1920f17f27b1679df20915230f99c3' }, this._getAccordion()));
    }
    //--------------------------------------------------------------------------
    //
    //  Functions (protected)
    //
    //--------------------------------------------------------------------------
    /**
     * Deselect all items in the accordion except the one with the provided id.
     * Only applies when selectionMode is "single" or "single-persist".
     *
     * @param id the id of the item to keep selected
     *
     * @protected
     */
    _deselectOthers(id) {
        if (this.listSelectionMode === "single" || this.listSelectionMode === "single-persist") {
            const items = this.el.shadowRoot.querySelectorAll("calcite-list-item");
            items.forEach(item => {
                if (item.id !== id) {
                    item.selected = false;
                }
            });
        }
    }
    /**
     * Get the Accordion component
     *
     * @returns the Accordion component
     *
     * @protected
     */
    _getAccordion() {
        const types = [];
        const accordion = this._sortedTemplateInfos.reduce((prev, cur) => {
            const displayType = this._getTypeForDisplay(cur.type, cur.typeKeywords);
            if (types.indexOf(displayType) < 0) {
                types.push(displayType);
                prev.push(this._getAccordionItem(cur));
            }
            return prev;
        }, []);
        return (h("calcite-accordion", { class: "border-override", selectionMode: "single" }, accordion));
    }
    /**
     * Get the Accordion Item component with the appropriate icon and template type
     * Only one accordion item per type.
     *
     * @param templateInfo the current templateInfo to handle
     *
     * @returns the Accordion Item component
     *
     * @protected
     */
    _getAccordionItem(templateInfo) {
        const _type = this._getTypeForDisplay(templateInfo.type, templateInfo.typeKeywords);
        const templateInfos = this._sortedTemplateInfos.filter(t => {
            const tType = this._getTypeForDisplay(t.type, t.typeKeywords);
            return tType === _type;
        });
        return (h("calcite-accordion-item", { description: `${_type} (${templateInfos.length})`, onMouseEnter: () => this.solutionTypeHover.emit({ itemType: _type, entering: true }), onMouseLeave: () => this.solutionTypeHover.emit({ itemType: _type, entering: false }) }, h("solution-item-icon", { class: "padding-start-1 display-flex align-center", slot: "actions-start", type: templateInfo.type, typeKeywords: templateInfo.typeKeywords }), this._getList(templateInfos)));
    }
    /**
     * Get the list of template infos for the current type
     *
     * @param templateInfos filtered list of templateInfos for the current type
     *
     * @returns the List component
     *
     * @protected
     */
    _getList(templateInfos) {
        const sortedTemplateInfos = this._sortTemplatesByTitle(templateInfos);
        return (h("calcite-list", { label: "", selectionAppearance: "border", selectionMode: this.listSelectionMode }, sortedTemplateInfos.map(t => this._getListItem(t))));
    }
    /**
     * Get list item for the current type
     *
     * @param templateInfo the current templateInfo to handle
     *
     * @returns the List item component
     *
     * @protected
     */
    _getListItem(templateInfo) {
        return (h("calcite-list-item", { description: templateInfo.snippet, id: templateInfo.id, label: templateInfo.title, onCalciteListItemSelect: () => {
                this._deselectOthers(templateInfo.id);
                this.solutionItemSelect.emit({ itemId: templateInfo.id, selected: true });
            }, onMouseEnter: () => this.solutionItemHover.emit({ itemId: templateInfo.id, entering: true }), onMouseLeave: () => this.solutionItemHover.emit({ itemId: templateInfo.id, entering: false }), value: templateInfo.id }, templateInfo.url
            ? h("calcite-action", { icon: "launch", onClick: () => window.open(templateInfo.url, "_blank"), slot: "actions-end", text: this._translations?.openDetails?.replace("{{solutionTitle}}", templateInfo.title) })
            : null));
    }
    /**
     * Sort the templates based on the title
     *
     * @returns the sorted templates
     *
     * @protected
     */
    _sortTemplatesByTitle(templateInfos) {
        return templateInfos.sort((a, b) => {
            if (a.title < b.title) {
                return -1;
            }
            if (a.title > b.title) {
                return 1;
            }
            return 0;
        });
    }
    /**
     * Sort the templates based on the defined order in _sortOrder
     *
     * @returns the sorted templates
     *
     * @protected
     */
    _sortTemplates() {
        return this.templateInfos.sort((a, b) => {
            const aType = this._getTypeForSort(a);
            const bType = this._getTypeForSort(b);
            const indexA = this._sortOrder.indexOf(aType);
            const indexB = this._sortOrder.indexOf(bType);
            return indexA - indexB;
        });
    }
    /**
     * This function will update the type value to match how we would like it sorted.
     *
     * @param templateInfo
     *
     * @returns the sorted templates
     *
     * @protected
     */
    _getTypeForSort(templateInfo) {
        let updatedType = this._getTypeForDisplay(templateInfo.type, templateInfo.typeKeywords);
        if (this._sortOrder.indexOf(updatedType) < 0) {
            // If we encounter an item type that is not in the list
            // put it between the "Desktop Application Template" and "Web Map" section
            updatedType = "TypeNotFound";
        }
        return updatedType;
    }
    /**
     * This function will update the type value to match how we would like it displayed.
     *
     * @param type the current item type
     * @param typeKeywords the type keywords for the current item
     *
     * @returns the updated type value
     *
     * @protected
     */
    _getTypeForDisplay(type, typeKeywords) {
        let _type = type;
        if (type === "Feature Service") {
            const isView = typeKeywords.indexOf("View Service") > -1;
            const isTable = typeKeywords.indexOf("Table") > -1;
            _type = isView && isTable ? "Table (hosted, view)" : isTable ? "Table (hosted)" :
                isView ? "Feature Layer (hosted, view)" : "Feature Layer (hosted)";
        }
        if (type === "Web Mapping Application") {
            _type = typeKeywords.indexOf("configurableApp") > -1 ?
                "Instant App" : _type;
        }
        _type = type === "Geoprocessing Service" ? "Tool" : _type;
        _type = type === "Feed" ? "Feed (hosted)" : _type;
        _type = type === "Real Time Analytic" ? "Real Time Analytic (hosted)" : _type;
        _type = type === "Big Data Analytic" ? "Big Data Analytic (hosted)" : _type;
        _type = type === "Vector Tile Service" ? "Tile Layer" : _type;
        return _type;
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
    static get is() { return "solution-item-accordion"; }
    static get encapsulation() { return "shadow"; }
    static get originalStyleUrls() {
        return {
            "$": ["solution-item-accordion.css"]
        };
    }
    static get styleUrls() {
        return {
            "$": ["solution-item-accordion.css"]
        };
    }
    static get properties() {
        return {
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
            "listSelectionMode": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "\"multiple\" | \"single\" | \"single-persist\" | \"none\"",
                    "resolved": "\"multiple\" | \"none\" | \"single\" | \"single-persist\"",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "Specifies the selection mode of the item-type lists used in the component, where:\r\n  \"multiple\" allows any number of selections,\r\n  \"single\" allows only one selection,\r\n  \"single-persist\" allows one selection and prevents de-selection, and\r\n  \"none\" does not allow any selections (default)"
                },
                "getter": false,
                "setter": false,
                "attribute": "list-selection-mode",
                "reflect": false,
                "defaultValue": "\"none\""
            },
            "templateInfos": {
                "type": "unknown",
                "mutable": false,
                "complexType": {
                    "original": "ITemplateInfo[]",
                    "resolved": "ITemplateInfo[]",
                    "references": {
                        "ITemplateInfo": {
                            "location": "import",
                            "path": "../../utils/interfaces",
                            "id": "src/utils/interfaces.ts::ITemplateInfo"
                        }
                    }
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "ITemplateInfo[]: Collection of template infos"
                },
                "getter": false,
                "setter": false,
                "defaultValue": "[]"
            }
        };
    }
    static get states() {
        return {
            "_sortedTemplateInfos": {},
            "_translations": {}
        };
    }
    static get events() {
        return [{
                "method": "solutionItemHover",
                "name": "solutionItemHover",
                "bubbles": true,
                "cancelable": true,
                "composed": true,
                "docs": {
                    "tags": [],
                    "text": ""
                },
                "complexType": {
                    "original": "ISolutionItemHover",
                    "resolved": "ISolutionItemHover",
                    "references": {
                        "ISolutionItemHover": {
                            "location": "import",
                            "path": "../../utils/interfaces",
                            "id": "src/utils/interfaces.ts::ISolutionItemHover"
                        }
                    }
                }
            }, {
                "method": "solutionItemSelect",
                "name": "solutionItemSelect",
                "bubbles": true,
                "cancelable": true,
                "composed": true,
                "docs": {
                    "tags": [],
                    "text": ""
                },
                "complexType": {
                    "original": "ISolutionItemSelected",
                    "resolved": "ISolutionItemSelected",
                    "references": {
                        "ISolutionItemSelected": {
                            "location": "import",
                            "path": "../../utils/interfaces",
                            "id": "src/utils/interfaces.ts::ISolutionItemSelected"
                        }
                    }
                }
            }, {
                "method": "solutionTypeHover",
                "name": "solutionTypeHover",
                "bubbles": true,
                "cancelable": true,
                "composed": true,
                "docs": {
                    "tags": [],
                    "text": ""
                },
                "complexType": {
                    "original": "ISolutionTypeHover",
                    "resolved": "ISolutionTypeHover",
                    "references": {
                        "ISolutionTypeHover": {
                            "location": "import",
                            "path": "../../utils/interfaces",
                            "id": "src/utils/interfaces.ts::ISolutionTypeHover"
                        }
                    }
                }
            }];
    }
    static get methods() {
        return {
            "deselectAll": {
                "complexType": {
                    "signature": "() => Promise<void>",
                    "parameters": [],
                    "references": {
                        "Promise": {
                            "location": "global",
                            "id": "global::Promise"
                        },
                        "HTMLCalciteAccordionItemElement": {
                            "location": "global",
                            "id": "global::HTMLCalciteAccordionItemElement"
                        }
                    },
                    "return": "Promise<void>"
                },
                "docs": {
                    "text": "Deselects all items in the accordion and closes the accordion item containing it.\r\nOnly applies when selectionMode is \"single\" or \"single-persist\".",
                    "tags": []
                }
            },
            "selectItem": {
                "complexType": {
                    "signature": "(id: string) => Promise<void>",
                    "parameters": [{
                            "name": "id",
                            "type": "string",
                            "docs": "the id of the item to select"
                        }],
                    "references": {
                        "Promise": {
                            "location": "global",
                            "id": "global::Promise"
                        },
                        "HTMLCalciteAccordionItemElement": {
                            "location": "global",
                            "id": "global::HTMLCalciteAccordionItemElement"
                        }
                    },
                    "return": "Promise<void>"
                },
                "docs": {
                    "text": "Selects an item in the accordion and expands the accordion item containing it.\r\nOnly applies when selectionMode is \"single\" or \"single-persist\".",
                    "tags": [{
                            "name": "param",
                            "text": "id the id of the item to select"
                        }]
                }
            }
        };
    }
    static get elementRef() { return "el"; }
    static get watchers() {
        return [{
                "propName": "locale",
                "methodName": "localeWatchHandler"
            }, {
                "propName": "templateInfos",
                "methodName": "templateInfosWatchHandler"
            }];
    }
}
