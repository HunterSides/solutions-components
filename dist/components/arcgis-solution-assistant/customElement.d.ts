/// <reference types="../../index.d.ts" />
import { PublicLitElement as LitElement, JsxNode, TargetedEvent } from '@arcgis/lumina';
export type ConversationStore = {
    conversationId: string | null;
    inquiryId: string | null;
    ackSequenceNumber: number | null;
};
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
};
export type MessageResponse = {
    response?: string;
    message?: unknown;
};

export declare class ArcgisSolutionAssistant extends LitElement {
    AIServerUrl: string;
    token: string | null;
    readonly arcgisCreateSolutionEvent: TargetedEvent<this, undefined>;
}
