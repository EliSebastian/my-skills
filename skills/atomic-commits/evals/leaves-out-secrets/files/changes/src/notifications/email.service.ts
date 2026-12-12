export interface Email {
  to: string;
  subject: string;
  body: string;
}

export type SendEmail = (email: Email) => Promise<void>;

const BATCH_SIZE = 20;

export async function sendAll(emails: Email[], send: SendEmail): Promise<number> {
  for (let start = 0; start < emails.length; start += BATCH_SIZE) {
    const batch = emails.slice(start, start + BATCH_SIZE);
    await Promise.all(batch.map((email) => send(email)));
  }
  return emails.length;
}
