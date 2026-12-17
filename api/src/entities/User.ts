import { Entity } from "./Entity";

export class User extends Entity<User> {
  id!: string;
  email!: string;
  passwordHash!: string;
  createdAt!: Date;
}
