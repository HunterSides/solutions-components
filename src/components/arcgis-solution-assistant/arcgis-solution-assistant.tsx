import { LitElement, createEvent, h, property, state, type JsxNode } from "@arcgis/lumina";
import { styles } from "./arcgis-solution-assistant.css";
import { renderTable , type SchemaData, renderExistingSolutionsTable  } from "./utils/renderSupport";

export type ConversationStore = {
  conversationId: string | null;
  inquiryId?: string | null;
  ackSequenceNumber?: number | null;
  context?: ConversationContext;
}

export type ConversationInput = {
  message?: string | null;
  conversationId?: string | null;
  context?: ConversationContext;
}

export type ConversationResponse = {
  conversationId: string;
  inquiryId: string;
  sequenceNumber: number;
  message?: string | null;
  context?: ConversationContext;
  hasMore: boolean;
}

export type ConversationContext = {
  kind: string;
  author: 'ai' | 'human' | 'system';
  intent: "Deploy solution" | "Design solution" | "General assistant" | "Recommend solution" | "Solution question" | "Unknown";
  customBuild: "" | "inspection";
}

export type DisplayMessage = {
  text: unknown;
  sender: 'ai' | 'human' | 'system';
  format: 'json' | 'text';
  inquiryId: string;
  intent: "Deploy solution" | "Design solution" | "General assistant" | "Recommend solution" | "Solution question" | "Unknown";
  customBuild: "" | "inspection";
}

export type MessageResponse = {
  response?: string;
  message?: unknown;
}

export type SolutionMatrix = {
  intent: string;
  solutionId: string;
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

    let userMessage: ConversationInput = { message: inputValue };
    //this.messages = [...this.messages, { text: userMessage.message, sender: 'user' }];
    if (this.conversationStore.conversationId !== null) {
      userMessage = {
        message: inputValue,
        conversationId: this.conversationStore.conversationId
      };
      console.log(this.conversationStore.context);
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
    const msg: ConversationStore = {
      conversationId: parameter.conversationId,
      ackSequenceNumber: parameter.sequenceNumber,
      inquiryId: parameter.inquiryId
    };

    const response: ConversationResponse = await this.requestAIServer(msg, token);
    if (response.hasMore) {
      // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition
      if (response.message && response.message !== null) {
        if (response.context) {
          this.conversationStore.context = response.context;
        }
        if (this._isValidJson(response.message) !== false) {
          this.jsonMessage = this._isValidJson(response.message) as MessageResponse;
          if (response.context?.intent === "Design solution") {//switch back to Design solution
            this.messages = [...this.messages, { text: this.jsonMessage, sender: response.context.author, format: "json", inquiryId: response.inquiryId, intent: response.context.intent, customBuild:response.context.customBuild }];
          } else {
            if (response.context?.intent === "Recommend solution") {
              this.messages = [...this.messages, { text: this.jsonMessage, sender: response.context.author, format: "json", inquiryId: response.inquiryId, intent: response.context.intent, customBuild:response.context.customBuild }];
            }
            else {
              if(response.context) {
                this.messages = [...this.messages, { text: this.jsonMessage.message, sender: response.context.author, format: "text", inquiryId: response.inquiryId, intent: response.context.intent, customBuild:response.context.customBuild }];
              }
            }
          }
          //this._jsonMessage = this._isValidJson(response.message);
        } else {
          if(response.context) {
            this.messages = [...this.messages, { text: response.message, sender: response.context.author, format: "text", inquiryId: response.inquiryId, intent: response.context.intent, customBuild:response.context.customBuild }];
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

  _solutionMatrix: SolutionMatrix[] = [
    {intent: "inspection", solutionId: "123456"},
    {intent: "foundation", solutionId: "456780"}
  ]

  //#endregion

  //#region State Properties

  @state() conversationStore: ConversationStore = {
    conversationId: null,
    inquiryId: null,
    ackSequenceNumber: null
  }

  @state() jsonMessage: MessageResponse = {};

  @state() messages: DisplayMessage[] = [];

  @state() private _isLoading = false;

  //#endregion

  //#region Public Properties

  @property() AIServerUrl = "http://localhost:8080/skills/solution_deployment/chat";

  @property() token: string | null = null;

  //#endregion

  //#region Events

  arcgisCreateSolutionEvent = createEvent<unknown>();

  //#endregion

  //#region Private Methods

  emitCreateSolutionEvent (context: DisplayMessage): unknown {
    console.log(context);
    const intentSolution = this._solutionMatrix.filter((solution) => solution.intent === context.intent)
    const payLoad: SolutionMatrix = {
      intent: "",
      solutionId: "",
    }
    if(intentSolution.length > 0) {
      payLoad.intent = intentSolution[0].intent;
      payLoad.solutionId = intentSolution[0].solutionId;
    }
    return this.arcgisCreateSolutionEvent.emit(payLoad);
  }

  //#endregion

  //#region Rendering

  override render(): JsxNode {
    const createContent = (msg: DisplayMessage): JsxNode => {
      if (msg.intent === 'Recommend solution') {
        return renderExistingSolutionsTable(msg);
      }
      else if (msg.intent === 'Design solution') {
        return this.renderExtraInformation(msg);
      } else {
        return <div></div>;
      }
    }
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
                  {msg.format === 'json' ? createContent(msg) : msg.text as JsxNode}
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

  renderExtraInformation (context: DisplayMessage): JsxNode {
    return <calcite-accordion>
      <calcite-accordion-item description="View the schema" heading="View Schema" expanded={true}>
        <calcite-card>
          {renderTable(context.text as SchemaData)}
        </calcite-card>
        <calcite-button onClick={() => this.emitCreateSolutionEvent(context)}>Deploy Solution</calcite-button>
      </calcite-accordion-item>
    </calcite-accordion>
  }

  //#endregion
}
