import type { DataSource, Repository } from "typeorm";
import { Session } from "../../entities";
import type { ISessionRepository } from "../../interfaces";
import { SessionModel } from "./models/SessionModel";

export class TypeORMSessionRepository implements ISessionRepository {
  protected repository: Repository<SessionModel>;

  constructor(dataSource: DataSource) {
    this.repository = dataSource.getRepository(SessionModel);
  }

  async create(session: Session): Promise<void> {
    await this.repository.insert({ ...session });
  }

  async findById(id: string): Promise<Session | null> {
    const model = await this.repository.findOneBy({ id });
    return model && new Session(model);
  }

  async delete(id: string): Promise<void> {
    await this.repository.delete({ id });
  }
}
