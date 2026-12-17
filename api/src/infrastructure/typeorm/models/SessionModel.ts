import { Column, Entity, JoinColumn, ManyToOne, PrimaryColumn } from "typeorm";
import { UserModel } from "./UserModel";

@Entity("sessions")
export class SessionModel {
  @PrimaryColumn({ type: "uuid" })
  id!: string;

  @Column({ type: "uuid" })
  userId!: string;

  // Supprimer un utilisateur supprime aussi ses sessions.
  @ManyToOne(() => UserModel, { onDelete: "CASCADE" })
  @JoinColumn({ name: "userId" })
  user?: UserModel;

  @Column({ type: "timestamptz" })
  expiresAt!: Date;
}
