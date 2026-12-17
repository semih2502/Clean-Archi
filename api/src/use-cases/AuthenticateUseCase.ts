import type { Session, User } from "../entities";
import type { ISessionRepository, IUseCase, IUserRepository } from "../interfaces";
import { UnauthenticatedError } from "./errors";

/** Retrouve l'utilisateur à partir de l'ID de session envoyé par le client. */
export class AuthenticateUseCase implements IUseCase<string, { user: User; session: Session }> {
  constructor(
    protected userRepository: IUserRepository,
    protected sessionRepository: ISessionRepository,
  ) {}

  async execute(sessionId: string): Promise<{ user: User; session: Session }> {
    const session = await this.sessionRepository.findById(sessionId);
    if (!session) {
      throw new UnauthenticatedError();
    }

    if (session.expiresAt <= new Date()) {
      await this.sessionRepository.delete(session.id);
      throw new UnauthenticatedError();
    }

    const user = await this.userRepository.findById(session.userId);
    if (!user) {
      throw new UnauthenticatedError();
    }

    return { user, session };
  }
}
