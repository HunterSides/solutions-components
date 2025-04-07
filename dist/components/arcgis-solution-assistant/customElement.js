import { c as n } from "../../chunks/runtime.js";
import { html as a } from "lit-html";
import { ref as o } from "lit-html/directives/ref.js";
import { LitElement as r, createEvent as c, safeClassMap as l } from "@arcgis/lumina";
import { css as h } from "@lit/reactive-element/css-tag.js";
/*! All material copyright Esri, All Rights Reserved, unless otherwise specified.
See https://js.arcgis.com/6.0/esri/copyright.txt for details.
v6.0.0 */
const d = h`:host{display:block}.chat-container{display:flex;flex-direction:column;gap:10px;max-width:400px;background-color:#d3d3d3;border-radius:10px;padding:10px}.chat-panel{--calcite-panel-background-color: "blue"}.chat-messages{display:flex;flex-direction:column;gap:8px;padding:10px;min-height:300px;max-height:300px;overflow-y:auto}.user-message{align-self:flex-end;background:var(--calcite-ui-brand);border-radius:8px;width:90%;--calcite-card-background-color: "blue";--calcite-card-border-color: "blue";color:#fff}.system-message{align-self:flex-start;background:var(--calcite-ui-foreground-1);border-radius:8px;width:90%;--calcite-card-background-color: "white";--calcite-card-border-color: "white"}.message-content{padding:0}.chat-input{display:flex;gap:8px}`;
class u extends r {
  constructor() {
    super(...arguments), this.handleSendMessage = async () => {
      if (!this.inputRef?.value.trim())
        return;
      this._isLoading = !0;
      const e = this.inputRef.value.trim();
      let i = { message: e };
      if (this.conversationStore.conversationId !== null) {
        if (i = {
          message: e,
          conversationId: this.conversationStore.conversationId
        }, this.token) {
          const s = await this.requestAIServer(i, this.token);
          this.loopRequest(s, this.token);
        }
      } else if (this.token) {
        const s = await this.requestAIServer(i, this.token);
        this.conversationStore.conversationId = s.conversationId, this.conversationStore.inquiryId = s.inquiryId, this.conversationStore.ackSequenceNumber = s.sequenceNumber, this.loopRequest(s, this.token);
      }
      this.inputRef.value = "";
    }, this.loopRequest = async (e, i) => {
      const s = {
        conversationId: e.conversationId,
        ackSequenceNumber: e.sequenceNumber,
        inquiryId: e.inquiryId
      }, t = await this.requestAIServer(s, i);
      t.hasMore ? (t.message && t.message !== null && (this._isValidJson(t.message) !== !1 ? (this.jsonMessage = this._isValidJson(t.message), t.context?.intent === "inspection" ? this.messages = [...this.messages, { text: this.jsonMessage, sender: t.context.author, format: "json", inquiryId: t.inquiryId }] : t.context && (this.jsonMessage.response && this.jsonMessage.response === "no" ? (this._resetConversation(), this.messages = [...this.messages, { text: "What else can I help you with?", sender: t.context.author, format: "text", inquiryId: t.inquiryId }]) : this.messages = [...this.messages, { text: this.jsonMessage.message, sender: t.context.author, format: "text", inquiryId: t.inquiryId }])) : t.context && (this.messages = [...this.messages, { text: t.message, sender: t.context.author, format: "text", inquiryId: t.inquiryId }])), this.loopRequest(t, i)) : this._isLoading = !1;
    }, this.requestAIServer = async (e, i) => await fetch(this.AIServerUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        token: i
      },
      body: JSON.stringify(e)
    }).then(async (s) => await s.json()).then((s) => s || "error").catch((s) => s), this.resetChat = () => {
      this._resetConversation(), this.messages = [], this.inputRef && (this.inputRef.value = "");
    }, this._isValidJson = (e) => {
      try {
        return JSON.parse(e);
      } catch {
        return !1;
      }
    }, this._resetConversation = () => {
      this.conversationStore.conversationId = null, this.conversationStore.inquiryId = null, this.conversationStore.ackSequenceNumber = null;
    }, this._setRef = (e) => {
      this.inputRef = e;
    }, this.conversationStore = {
      conversationId: null,
      inquiryId: null,
      ackSequenceNumber: null
    }, this.jsonMessage = {}, this.messages = [], this._isLoading = !1, this.AIServerUrl = "http://localhost:8080/skills/solution_deployment/chat", this.token = null, this.arcgisCreateSolutionEvent = c();
  }
  static {
    this.properties = { conversationStore: 16, jsonMessage: 16, messages: 16, _isLoading: 16, AIServerUrl: 1, token: 1 };
  }
  static {
    this.styles = d;
  }
  //#endregion
  //#region Private Methods
  emitCreateSolutionEvent(e) {
    return console.log(e), this.arcgisCreateSolutionEvent.emit();
  }
  //#endregion
  //#region Rendering
  render() {
    return a`<div class="chat-container"><calcite-panel class="chat-panel" heading="Solution Assistant">${this.messages.length > 0 ? a`<calcite-button @click=${this.resetChat} slot=header-actions-end appearance=transparent>Reset</calcite-button>` : ""}<div class="chat-messages">${this.messages.map((e) => a`<calcite-card class=${l(e.sender === "human" ? "user-message" : "system-message")}><div class="message-content"><strong>${e.sender === "human" ? "You:" : "AI:"}</strong>${e.format === "json" ? this.renderExtraInformation(e.text) : e.text}</div></calcite-card>`)}</div></calcite-panel><div class="chat-input"><calcite-text-area placeholder="Type your message..." auto-grow value="I would like to assess and capture the condition of bus stops in our city?" ${o(this._setRef)}></calcite-text-area><calcite-button @click=${this.handleSendMessage} .disabled=${!!this._isLoading}>${this._isLoading ? a`<calcite-loader label=processing... inline></calcite-loader>` : "Send"}</calcite-button></div></div>`;
  }
  renderExtraInformation(e) {
    return a`<calcite-accordion><calcite-accordion-item description="View the JSON schema" heading="View Schema"><calcite-card><calcite-button @click=${() => this.emitCreateSolutionEvent(e)}>Create Solution</calcite-button></calcite-card><calcite-card><pre>${JSON.stringify(e, null, 2)}</pre></calcite-card></calcite-accordion-item></calcite-accordion>`;
  }
}
n("arcgis-solution-assistant", u);
export {
  u as ArcgisSolutionAssistant
};
