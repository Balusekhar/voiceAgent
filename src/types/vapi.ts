/**
 * Vapi-related shapes. Per the types-folder rule, import Vapi domain types from
 * here. The webhook payloads are typed loosely (only the fields we read) because
 * the SDK's server-message types are large discriminated unions and the webhook
 * body arrives as untyped JSON.
 */

/** Arguments for placing a single outbound call (see `createOutboundCall`). */
export interface CreateOutboundCallParams {
  /** The target's phone number in E.164 (e.g. "+16475551234"). */
  number: string;
  /** Name of the person/business being called — fills `{{targetName}}`. */
  targetName: string;
  /** Name of the user the call is placed on behalf of — fills `{{userName}}`. */
  userName: string;
  /** The concrete objective of the call — fills `{{goal}}`. */
  goal: string;
}

/** Subset of a Vapi `end-of-call-report` artifact we read. */
export interface VapiArtifact {
  recordingUrl?: string;
  stereoRecordingUrl?: string;
  recording?: { recordingUrl?: string; stereoRecordingUrl?: string };
  transcript?: string;
}

/**
 * Minimal shape of the `message` object on a Vapi server webhook. Only the
 * fields the webhook route reads are declared; everything else is ignored.
 */
export interface VapiWebhookMessage {
  type: string; // "status-update" | "end-of-call-report" | "hang" | ...
  status?: string; // on status-update: "in-progress" | "ended" | ...
  endedReason?: string;
  call?: { id?: string; status?: string };
  artifact?: VapiArtifact;
  analysis?: { summary?: string };
}

/** Top-level Vapi webhook body: `{ message: { ... } }`. */
export interface VapiWebhookBody {
  message?: VapiWebhookMessage;
}
