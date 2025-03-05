import { LitElement, createEvent, h, property, state, type JsxNode } from "@arcgis/lumina";
import { styles } from "./arcgis-solution-assistant.css";

export type ConversationStore = {
  conversationId: string | null;
  inquiryId: string | null;
  ackSequenceNumber: number | null;
}

export type ConversationResponse = {
  conversationId: string;
  inquiryId: string;
  sequenceNumber: number;
  message?: string | null;
  context?: {
    author: 'ai' | 'human' | 'system';
    intent: string;
  };
  hasMore: boolean;
}

export type MessageResponse = {
  response?: string;
  message?: unknown;
}

declare global {
  interface DeclareElements {
    "arcgis-solution-assistant": ArcgisSolutionAssistant;
  }
}

export class ArcgisSolutionAssistant extends LitElement {
  //#region Static Members

  // Declare styles for the component
  static override styles = styles;

  //#endregion

  //#region Private Properties

  private inputRef!: HTMLCalciteTextAreaElement | undefined;

  handleSendMessage = async (): Promise<void> => {
    if (!this.inputRef?.value.trim()) {return;}
    this._isLoading = true;
    const inputValue = this.inputRef.value.trim();

    let userMessage: unknown = { message: inputValue };
    //this.messages = [...this.messages, { text: userMessage.message, sender: 'user' }];
    if (this.conversationStore.conversationId !== null) {
      userMessage = {
        message: inputValue,
        conversationId: this.conversationStore.conversationId
      };
      if(this.token) {
        const response = await this.requestAIServer(userMessage, this.token);
        void this.loopRequest(response, this.token);
      }
    } else {
      if(this.token) {
        const response: ConversationResponse = await this.requestAIServer(userMessage, this.token);
        this.conversationStore.conversationId = response.conversationId;
        this.conversationStore.inquiryId = response.inquiryId;
        this.conversationStore.ackSequenceNumber = response.sequenceNumber;
        void this.loopRequest(response, this.token);
      }
    }

    this.inputRef.value = ''; // Clear input
  };

  loopRequest = async (parameter: ConversationResponse, token: string): Promise<void> => {
    const msg = {
      conversationId: parameter.conversationId,
      ackSequenceNumber: parameter.sequenceNumber,
      inquiryId: parameter.inquiryId
    };
    if(parameter.context?.intent) {
      msg.context.intent = parameter.context.intent
    }

    const response: ConversationResponse = await this.requestAIServer(msg, token);
    if (response.hasMore) {
      // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition
      if (response.message && response.message !== null) {
        if (this._isValidJson(response.message) !== false) {
          this.jsonMessage = this._isValidJson(response.message) as MessageResponse;
          if (response.context?.intent === "inspection") {
            this.messages = [...this.messages, { text: this.jsonMessage, sender: response.context.author, format: "json", inquiryId: response.inquiryId }];
          } else {
            //if the intention from the user is determined to be NO from the LLM, reset the conversation for a new conversation
            if(response.context) {
              if (this.jsonMessage.response && this.jsonMessage.response === "no") {
                this._resetConversation();
                this.messages = [...this.messages, { text: "What else can I help you with?", sender: response.context.author, format: "text", inquiryId: response.inquiryId }];
              } else {
                this.messages = [...this.messages, { text: this.jsonMessage.message, sender: response.context.author, format: "text", inquiryId: response.inquiryId }];
              }
            }
          }
          //this._jsonMessage = this._isValidJson(response.message);
        } else {
          if(response.context) {
            this.messages = [...this.messages, { text: response.message, sender: response.context.author, format: "text", inquiryId: response.inquiryId }];
          }
        }
      }
      void this.loopRequest(response, token);
    } else {
      this._isLoading = false;
    }
  }

  requestAIServer = async (requestInfo: unknown, token: string): Promise<ConversationResponse> => await fetch(this.AIServerUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        token
      },
      body: JSON.stringify(requestInfo)
    })
      .then(async response => await response.json())
      .then(data => {
        if (data) {
          return data;
        } else {
          return "error";
        }
      })
      .catch(error => error)

  resetChat = (): void => {
    this._resetConversation()
    this.messages = [];
    if(this.inputRef) {
      this.inputRef.value = ''; // Clear input
    }
  }

  _isValidJson = (str: string): MessageResponse | boolean => {
    try {
      return JSON.parse(str);
    } catch {
      return false;
    }
  }

  _resetConversation = (): void => {
    this.conversationStore.conversationId = null;
    this.conversationStore.inquiryId = null;
    this.conversationStore.ackSequenceNumber = null;
  }

  _setRef = (el: HTMLCalciteTextAreaElement): void => {
    this.inputRef = el;
  };

  //#endregion

  //#region State Properties

  @state() conversationStore: ConversationStore = {
    conversationId: null,
    inquiryId: null,
    ackSequenceNumber: null
  }

  @state() jsonMessage: MessageResponse = {};

  @state() messages: { text: unknown; sender: 'ai' | 'human' | 'system', format: 'json' | 'text', inquiryId: string }[] = [];

  @state() private _isLoading = false;

  //#endregion

  //#region Public Properties

  @property() AIServerUrl = "http://localhost:8080/skills/solution_deployment/chat";

  @property() token: string | null = null;

  //#endregion

  //#region Events

  arcgisCreateSolutionEvent = createEvent();

  //#endregion

  //#region Private Methods

  emitCreateSolutionEvent (value: unknown): unknown {
    console.log(value);
    return this.arcgisCreateSolutionEvent.emit();
  }

  //#endregion

  //#region Rendering

  override render(): JsxNode {
    return (
      <div class="chat-container">
        <calcite-panel class="chat-panel" heading="Solution Assistant">
          {this.messages.length > 0 ?
            <calcite-button onClick={this.resetChat} slot="header-actions-end" appearance="transparent">Reset</calcite-button>
            :
            ""
          }
          <div class="chat-messages">
            {this.messages.map((msg) => (
              <calcite-card class={msg.sender === 'human' ? 'user-message' : 'system-message'}>
                <div class="message-content">
                  <strong>{msg.sender === 'human' ? 'You:' : 'AI:'}</strong>
                  {msg.format === 'json' ? this.renderExtraInformation(msg.text) : msg.text}
                </div>
              </calcite-card>
            ))}
          </div>
        </calcite-panel>

        <div class="chat-input">
          <calcite-text-area ref={this._setRef} placeholder="Type your message..." auto-grow value="I would like to assess and capture the condition of bus stops in our city?"></calcite-text-area>
          <calcite-button onClick={this.handleSendMessage} disabled={!!this._isLoading}>
            {this._isLoading ? <calcite-loader label="processing..." inline={true}></calcite-loader> : "Send"}
          </calcite-button>
        </div>
      </div>
    );
  }

  renderExtraInformation (context: unknown): JsxNode {
    return <calcite-accordion>
      <calcite-accordion-item description="View the JSON schema" heading="View Schema">
        <calcite-card>
          <calcite-button onClick={() => this.emitCreateSolutionEvent(context)}>Create Solution</calcite-button>
        </calcite-card>
        <calcite-card>
          <pre>{JSON.stringify(context, null, 2)}</pre>
        </calcite-card>
      </calcite-accordion-item>
    </calcite-accordion>
  }

  //#endregion
}
