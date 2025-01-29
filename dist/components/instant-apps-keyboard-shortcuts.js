/*!
 * Copyright 2022 Esri
 * Licensed under the Apache License, Version 2.0
 * http://www.apache.org/licenses/LICENSE-2.0
 */
import { proxyCustomElement, HTMLElement, h, Host } from '@stencil/core/internal/client';
import { g as getMessages } from './locale2.js';

const instantAppsKeyboardShortcutsCss = ":host .instant-apps-keyboard-shortcuts__content{display:flex;flex-direction:column;font-family:var(--calcite-sans-family);font-size:0.875rem;background-color:var(--calcite-color-background);color:var(--calcite-color-text-1);width:auto;padding:0.5em;margin-bottom:0;overflow:auto}:host .instant-apps-keyboard-shortcuts__content table{border:none;border-collapse:collapse;width:100%;margin-bottom:1em}:host .instant-apps-keyboard-shortcuts__content table td,:host .instant-apps-keyboard-shortcuts__content table th{border:solid 1px var(--calcite-color-border-1);padding:0.5rem 0.75rem 0.5rem 0.75rem;white-space:normal}:host .instant-apps-keyboard-shortcuts__content table td:lang(ja),:host .instant-apps-keyboard-shortcuts__content table td:lang(ja-JP),:host .instant-apps-keyboard-shortcuts__content table th:lang(ja-JP),:host .instant-apps-keyboard-shortcuts__content table th:lang(ja){white-space:nowrap}:host .instant-apps-keyboard-shortcuts__content tr:nth-child(even){background-color:var(--calcite-color-foreground-2)}:host .instant-apps-keyboard-shortcuts__content tr th{padding:0.5em 0.7em;font-weight:400}";
const InstantAppsKeyboardShortcutsStyle0 = instantAppsKeyboardShortcutsCss;

const CSS = {
    content: 'instant-apps-keyboard-shortcuts__content',
};
const InstantAppsKeyboardShortcuts$1 = /*@__PURE__*/ proxyCustomElement(class InstantAppsKeyboardShortcuts extends HTMLElement {
    constructor() {
        super();
        this.__registerHost();
        this.__attachShadow();
        this.messages = undefined;
        this.view = undefined;
    }
    render() {
        var _a, _b, _c, _d, _e, _f, _g;
        const commands = ((_a = this === null || this === void 0 ? void 0 : this.view) === null || _a === void 0 ? void 0 : _a.type) === '2d' || !(this === null || this === void 0 ? void 0 : this.view) ? this._getMapViewCommands() : this._getSceneViewCommands();
        const modifierKey = this._isMacLike() ? 'Option' : 'Alt';
        return (h(Host, { key: 'd84c8955b37d88dd1fd13c37330769378a596c67' }, h("calcite-block", { key: 'd647d6282973ad8bc6ad784692a76dc7481fd192', open: true, class: CSS.content, heading: (_c = (_b = this === null || this === void 0 ? void 0 : this.messages) === null || _b === void 0 ? void 0 : _b.generalShortcuts) === null || _c === void 0 ? void 0 : _c.label }, h("table", { key: 'd78bb063964ace1a26539313c20557e57c5b0e7f' }, this.renderTableHeader(), h("tr", { key: '5a7361aee44808045f1b5adb1cb07e9d74c395bb' }, h("td", { key: 'e91dc6fb5e3c0ac2964717c618b66d387224dc75' }, `${modifierKey} + M`), h("td", { key: '159e6b873b599ceaf3e381062f305f452d7e2c95' }, (_e = (_d = this === null || this === void 0 ? void 0 : this.messages) === null || _d === void 0 ? void 0 : _d.generalShortcuts) === null || _e === void 0 ? void 0 : _e.title))), h("calcite-label", { key: 'a5a6eaf74f20fd364132f6a08af57eb4cc341dac' }, (_g = (_f = this === null || this === void 0 ? void 0 : this.messages) === null || _f === void 0 ? void 0 : _f.generalShortcuts) === null || _g === void 0 ? void 0 : _g.title), h("table", { key: 'cac31048d7d7fc3869d1454e391d40ca79a7d304' }, this.renderTableHeader(), commands.map(command => (h("tr", null, h("td", null, command.alias), h("td", null, command.title))))))));
    }
    componentDidLoad() {
        getMessages(this);
    }
    renderTableHeader() {
        var _a, _b;
        return (this === null || this === void 0 ? void 0 : this.messages) ? (h("tr", null, h("th", null, (_a = this === null || this === void 0 ? void 0 : this.messages) === null || _a === void 0 ? void 0 : _a.generalShortcuts.shortcut), h("th", null, (_b = this === null || this === void 0 ? void 0 : this.messages) === null || _b === void 0 ? void 0 : _b.generalShortcuts.action))) : null;
    }
    _getMapViewCommands() {
        var _a;
        const enableRotationCommands = ((_a = this.view) === null || _a === void 0 ? void 0 : _a.type) === '2d' && this.view.constraints.rotationEnabled;
        const allMessages = (this === null || this === void 0 ? void 0 : this.messages)
            ? [
                {
                    alias: this === null || this === void 0 ? void 0 : this.messages.mapShortcuts.arrowKeys,
                    title: this === null || this === void 0 ? void 0 : this.messages.mapShortcuts.nudge,
                    show: true,
                },
                {
                    alias: 'N',
                    title: this === null || this === void 0 ? void 0 : this.messages.mapShortcuts.N,
                    show: enableRotationCommands,
                },
                {
                    alias: 'A',
                    title: this === null || this === void 0 ? void 0 : this.messages.mapShortcuts.A,
                    show: enableRotationCommands,
                },
                {
                    alias: 'D',
                    title: this === null || this === void 0 ? void 0 : this.messages.mapShortcuts.D,
                    show: enableRotationCommands,
                },
                {
                    alias: '+',
                    title: this === null || this === void 0 ? void 0 : this.messages.mapShortcuts.plus,
                    show: true,
                },
                {
                    alias: '-',
                    title: this === null || this === void 0 ? void 0 : this.messages.mapShortcuts.minus,
                    show: true,
                },
            ]
            : [];
        return (this === null || this === void 0 ? void 0 : this.messages) ? allMessages === null || allMessages === void 0 ? void 0 : allMessages.filter(m => m.show) : [];
    }
    _getSceneViewCommands() {
        var _a;
        /* Arrow Keys(nudge), U and J are only
         supported in global scenes*/
        const isGlobal = ((_a = this.view) === null || _a === void 0 ? void 0 : _a.type) === '3d' && this.view.viewingMode === 'global';
        const allMessages = (this === null || this === void 0 ? void 0 : this.messages)
            ? [
                {
                    alias: this === null || this === void 0 ? void 0 : this.messages.mapShortcuts.arrowKeys,
                    title: this === null || this === void 0 ? void 0 : this.messages.mapShortcuts.nudge,
                    show: !!isGlobal,
                },
                {
                    alias: 'P',
                    title: this === null || this === void 0 ? void 0 : this.messages.sceneShortcuts.P,
                    show: true,
                },
                {
                    alias: 'N',
                    title: this === null || this === void 0 ? void 0 : this.messages.sceneShortcuts.N,
                    show: true,
                },
                {
                    alias: 'W',
                    title: this === null || this === void 0 ? void 0 : this.messages.sceneShortcuts.W,
                    show: true,
                },
                {
                    alias: 'A',
                    title: this === null || this === void 0 ? void 0 : this.messages.sceneShortcuts.A,
                    show: true,
                },
                {
                    alias: 'D',
                    title: this === null || this === void 0 ? void 0 : this.messages.sceneShortcuts.D,
                    show: true,
                },
                {
                    alias: 'S',
                    title: this === null || this === void 0 ? void 0 : this.messages.sceneShortcuts.S,
                    show: true,
                },
                {
                    alias: 'J',
                    title: this === null || this === void 0 ? void 0 : this.messages.sceneShortcuts.globalCommands.J,
                    show: !!isGlobal,
                },
                {
                    alias: 'U',
                    title: this === null || this === void 0 ? void 0 : this.messages.sceneShortcuts.globalCommands.U,
                    show: !!isGlobal,
                },
            ]
            : [];
        return (this === null || this === void 0 ? void 0 : this.messages) ? allMessages === null || allMessages === void 0 ? void 0 : allMessages.filter(m => m.show) : [];
    }
    _isMacLike() {
        return /(Mac)/iu.test(navigator.platform);
    }
    get el() { return this; }
    static get style() { return InstantAppsKeyboardShortcutsStyle0; }
}, [1, "instant-apps-keyboard-shortcuts", {
        "view": [16],
        "messages": [32]
    }]);
function defineCustomElement$1() {
    if (typeof customElements === "undefined") {
        return;
    }
    const components = ["instant-apps-keyboard-shortcuts"];
    components.forEach(tagName => { switch (tagName) {
        case "instant-apps-keyboard-shortcuts":
            if (!customElements.get(tagName)) {
                customElements.define(tagName, InstantAppsKeyboardShortcuts$1);
            }
            break;
    } });
}
defineCustomElement$1();

const InstantAppsKeyboardShortcuts = InstantAppsKeyboardShortcuts$1;
const defineCustomElement = defineCustomElement$1;

export { InstantAppsKeyboardShortcuts, defineCustomElement };
