import { Column, Entity, PrimaryColumn } from "typeorm";

// Le type SQL est toujours précisé dans @Column : tsx (utilisé par `npm run dev`)
// ne génère pas les métadonnées qui permettraient à TypeORM de le déduire.
@Entity("users")
export class UserModel {
  @PrimaryColumn({ type: "uuid" })
  id!: string;

  @Column({ type: "varchar", unique: true })
  email!: string;

  @Column({ type: "varchar" })
  passwordHash!: string;

  @Column({ type: "timestamptz" })
  createdAt!: Date;
}
