export interface CreateTokenInput {
  userId: string;
  scopes: string[];
  expiresInMinutes: number;
}

export type TokenResponse = {
  id: string;
  userId: string;
  scopes: string[];
  createdAt: string;
  expiresAt: string;
  token: string;
};
