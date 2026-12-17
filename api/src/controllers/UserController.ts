import type { User } from "../entities";
import type {
  IAuthenticatedRequest,
  IPasswordHasher,
  IRequest,
  IResponse,
  IUserRepository,
  IValidator,
} from "../interfaces";
import { CreateUserUseCase, type Credentials } from "../use-cases";

export class UserController {
  constructor(
    protected userRepository: IUserRepository,
    protected passwordHasher: IPasswordHasher,
    protected validator: IValidator<Credentials>,
  ) {}

  async create(req: IRequest): Promise<IResponse> {
    const createUser = new CreateUserUseCase(
      this.userRepository,
      this.passwordHasher,
      this.validator,
    );
    const user = await createUser.execute(req.body);

    return { statusCode: 201, body: this.present(user) };
  }

  async me(req: IAuthenticatedRequest): Promise<IResponse> {
    return { statusCode: 200, body: this.present(req.user) };
  }

  /** Le hash du mot de passe ne doit jamais sortir de l'API. */
  protected present(user: User) {
    return { id: user.id, email: user.email, createdAt: user.createdAt };
  }
}
