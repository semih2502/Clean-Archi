import { type DataSource, QueryFailedError, type Repository } from "typeorm";
import { User } from "../../entities";
import type { IUserRepository } from "../../interfaces";
import { EmailAlreadyUsedError } from "../../use-cases";
import { UserModel } from "./models/UserModel";

const PG_UNIQUE_VIOLATION = "23505";

export class TypeORMUserRepository implements IUserRepository {
  protected repository: Repository<UserModel>;

  constructor(dataSource: DataSource) {
    this.repository = dataSource.getRepository(UserModel);
  }

  async create(user: User): Promise<void> {
    try {
      await this.repository.insert({ ...user });
    } catch (error) {
      // Deux inscriptions simultanées avec le même email : la base a le dernier mot.
      if (error instanceof QueryFailedError && error.driverError.code === PG_UNIQUE_VIOLATION) {
        throw new EmailAlreadyUsedError();
      }
      throw error;
    }
  }

  async findByEmail(email: string): Promise<User | null> {
    const model = await this.repository.findOneBy({ email });
    return model && new User(model);
  }

  async findById(id: string): Promise<User | null> {
    const model = await this.repository.findOneBy({ id });
    return model && new User(model);
  }
}
