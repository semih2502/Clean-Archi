import type { Session, User } from "../entities";

export interface IRequest {
  body: unknown;
}

export interface IAuthenticatedRequest extends IRequest {
  user: User;
  session: Session;
}

export interface IResponse {
  statusCode: number;
  body?: unknown;
  /** Session à enregistrer côté client, ou null pour l'effacer. */
  session?: Session | null;
}
