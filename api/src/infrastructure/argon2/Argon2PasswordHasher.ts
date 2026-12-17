import argon2 from "argon2";
import type { IPasswordHasher } from "../../interfaces";

export class Argon2PasswordHasher implements IPasswordHasher {
  // argon2id par défaut ; le sel est généré et stocké dans le hash.
  hash(password: string): Promise<string> {
    return argon2.hash(password);
  }

  verify(hash: string, password: string): Promise<boolean> {
    return argon2.verify(hash, password);
  }
}
