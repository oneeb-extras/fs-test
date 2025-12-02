import { CreateTokenInput } from "./types";

export function validateCreateTokenInput(data: any): CreateTokenInput {
  if (!data || typeof data !== "object") throw new Error("Invalid payload");

  const { userId, scopes, expiresInMinutes } = data;

  if (typeof userId !== "string" || userId.trim() === "")
    throw new Error("userId must be a non-empty string");

  if (!Array.isArray(scopes) || scopes.length === 0 || !scopes.every(s => typeof s === "string"))
    throw new Error("scopes must be a non-empty array of strings");

  if (!Number.isInteger(expiresInMinutes) || expiresInMinutes <= 0)
    throw new Error("expiresInMinutes must be a positive integer");

  return { userId: userId.trim(), scopes, expiresInMinutes };
}
