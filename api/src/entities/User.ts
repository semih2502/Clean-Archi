import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn } from "typeorm";

// Le type SQL est toujours précisé dans @Column : tsx (utilisé par `npm run dev`)
// ne génère pas les métadonnées qui permettraient à TypeORM de le déduire.
@Entity("users")
export class User {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column({ type: "varchar", unique: true })
  email!: string;

  @CreateDateColumn()
  createdAt!: Date;
}
