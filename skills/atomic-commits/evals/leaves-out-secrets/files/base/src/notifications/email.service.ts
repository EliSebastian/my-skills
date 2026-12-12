export interface Email {
  to: string;
  subject: string;
  body: string;
}

export type SendEmail = (email: Email) => Promise<void>;

export async function sendAll(emails: Email[], send: SendEmail): Promise<number> {
  let sent = 0;
  for (const email of emails) {
    await send(email);
    sent += 1;
  }
  return sent;
}
