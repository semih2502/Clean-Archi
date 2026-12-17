import { Entity } from "./Entity";

export class Session extends Entity<Session> {
  id!: string;
  userId!: string;
  expiresAt!: Date;
}
