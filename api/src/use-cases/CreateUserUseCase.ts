import { User } from "../entities";
import type { IPasswordHasher, IUseCase, IUserRepository, IValidator } from "../interfaces";
import { EmailAlreadyUsedError } from "./errors";

export interface Credentials {
  email: string;
  password: string;
}

export class CreateUserUseCase implements IUseCase<unknown, User> {
  constructor(
    protected userRepository: IUserRepository,
    protected passwordHasher: IPasswordHasher,
    protected validator: IValidator<Credentials>,
  ) {}

  async execute(input: unknown): Promise<User> {
    const { email, password } = this.validator.validate(input);

    if (await this.userRepository.findByEmail(email)) {
      throw new EmailAlreadyUsedError();
    }

    const user = new User({
      id: crypto.randomUUID(),
      email,
      passwordHash: await this.passwordHasher.hash(password),
      createdAt: new Date(),
    });
    await this.userRepository.create(user);

    return user;
  }
}
