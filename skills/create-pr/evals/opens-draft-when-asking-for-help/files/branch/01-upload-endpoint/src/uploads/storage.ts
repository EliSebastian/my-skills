import { config } from "../config";

export async function putObject(key: string, data: Buffer): Promise<string> {
  const response = await fetch(`https://storage.example.com/${config.storageBucket}/${key}`, {
    method: "PUT",
    body: data,
  });
  if (!response.ok) throw new Error(`storage answered ${response.status}`);
  return `https://cdn.example.com/${config.storageBucket}/${key}`;
}
