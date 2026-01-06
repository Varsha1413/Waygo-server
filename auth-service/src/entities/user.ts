import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
} from "typeorm";

@Entity()
export class User {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ unique: true })
  email!: string;

  @Column()
  password!: string;

  @Column({ default: "USER" })
  role!: string;

  @Column({ nullable: true })
  token!: string;

  @Column({ type: "timestamp", nullable: true })
  token_expire_at!: Date;

  @Column({ nullable: true })
  otp_token!: string;

  @Column({ type: "timestamp", nullable: true })
  otp_token_expire_at!: Date;

  @Column({ nullable: true })
  reset_token!: string;

  @Column({ type: "timestamp", nullable: true })
  reset_token_expire_at!: Date;

  @Column({ nullable: true })
  opt!: number;

  @Column({ type: "timestamp", nullable: true })
  otp_expire_at!: Date;

  @CreateDateColumn()
  createdAt!: Date;
}
