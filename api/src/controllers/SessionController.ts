import type {
  IAuthenticatedRequest,
  IPasswordHasher,
  IRequest,
  IResponse,
  ISessionRepository,
  IUserRepository,
  IValidator,
} from "../interfaces";
import { type Credentials, LoginUseCase, LogoutUseCase } from "../use-cases";

export class SessionController {
  constructor(
    protected userRepository: IUserRepository,
    protected sessionRepository: ISessionRepository,
    protected passwordHasher: IPasswordHasher,
    protected validator: IValidator<Credentials>,
  ) {}

  async login(req: IRequest): Promise<IResponse> {
    const login = new LoginUseCase(
      this.userRepository,
      this.sessionRepository,
      this.passwordHasher,
      this.validator,
    );
    const session = await login.execute(req.body);

    // L'ID de session part uniquement dans le cookie, pas dans le corps.
    return {
      statusCode: 201,
      body: { userId: session.userId, expiresAt: session.expiresAt },
      session,
    };
  }

  async logout(req: IAuthenticatedRequest): Promise<IResponse> {
    await new LogoutUseCase(this.sessionRepository).execute(req.session.id);

    return { statusCode: 204, session: null };
  }
}
