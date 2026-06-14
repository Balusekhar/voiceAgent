export interface SendSmsParams {
  to: string;
  body: string;
}

export interface SendWhatsAppParams {
  to: string;
  body: string;
}

export interface MessageResult {
  sid: string;
  status: string;
  to: string;
  from: string;
  body: string;
}
