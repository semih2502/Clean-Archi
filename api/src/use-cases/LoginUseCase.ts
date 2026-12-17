import { Session } from "../entities";
import type {
  IPasswordHasher,
  ISessionRepository,
  IUseCase,
  IUserRepository,
  IValidator,
} from "../interfaces";
import type { Credentials } from "./CreateUserUseCase";
import { InvalidCredentialsError } from "./errors";

const SESSION_DURATION_MS = 7 * 24 * 60 * 60 * 1000;

export class LoginUseCase implements IUseCase<unknown, Session> {
  constructor(
    protected userRepository: IUserRepository,
    protected sessionRepository: ISessionRepository,
    protected passwordHasher: IPasswordHasher,
    protected validator: IValidator<Credentials>,
  ) {}

  async execute(input: unknown): Promise<Session> {
    const { email, password } = this.validator.validate(input);

    const user = await this.userRepository.findByEmail(email);
    if (!user || !(await this.passwordHasher.verify(user.passwordHash, password))) {
      throw new InvalidCredentialsError();
    }

    const session = new Session({
      id: crypto.randomUUID(),
      userId: user.id,
      expiresAt: new Date(Date.now() + SESSION_DURATION_MS),
    });
    await this.sessionRepository.create(session);

    return session;
  }
}
