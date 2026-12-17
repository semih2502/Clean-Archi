import type { ISessionRepository, IUseCase } from "../interfaces";

export class LogoutUseCase implements IUseCase<string, void> {
  constructor(protected sessionRepository: ISessionRepository) {}

  async execute(sessionId: string): Promise<void> {
    await this.sessionRepository.delete(sessionId);
  }
}
