export interface FAQ {
  question: string;
  answer: string;
}

export interface SubjectFAQ {
  subject: string;
  faqs: FAQ[];
}

export interface FAQIndexPayloadMetaData {
  question: string;
  subject: string;
}

export interface FAQIndexPayload extends FAQPayload {
  index: string;
}

export interface FAQPayload {
  pageContent: string;
  metadata: FAQIndexPayloadMetaData;
}

export interface ChatWorkflow {
  id: string;
  query: string;
  contents?: string;
  answer?: string;
}

export interface IRetrievedContents {
  id: string;
  payload: FAQPayload;
  score: number;
  version: number;
}
