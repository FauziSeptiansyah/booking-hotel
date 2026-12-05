import { readCollection, writeCollection, delay, generateId } from "@/src/lib/local-db";

const MESSAGES_COLLECTION = "contact_messages";

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  message: string;
  createdAt: string;
}

export interface SubmitContactInput {
  name: string;
  email: string;
  message: string;
}

function getMessagesSync(): ContactMessage[] {
  return readCollection<ContactMessage>(MESSAGES_COLLECTION, []);
}

export async function submitContactMessage(input: SubmitContactInput): Promise<ContactMessage> {
  await delay(400);

  const messages = getMessagesSync();
  const newMessage: ContactMessage = {
    id: generateId("msg"),
    name: input.name.trim(),
    email: input.email.trim(),
    message: input.message.trim(),
    createdAt: new Date().toISOString(),
  };

  writeCollection(MESSAGES_COLLECTION, [...messages, newMessage]);
  return newMessage;
}
