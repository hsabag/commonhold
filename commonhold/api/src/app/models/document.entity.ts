import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { Project } from './project.entity';
import { PurchaseGroup } from './purchase-group.entity';
import { User } from './user.entity';

@Entity()
export class Document {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string;

  @Column()
  type: string;

  @Column()
  url: string;

  @ManyToOne(() => Project, { nullable: true })
  project: Project;

  @ManyToOne(() => PurchaseGroup, { nullable: true })
  group: PurchaseGroup;

  @ManyToOne(() => User, { nullable: true })
  developer: User;

  @ManyToOne(() => User, { nullable: true })
  buyer: User;

  @Column('simple-array', { nullable: true })
  signedBy: string[];

  @Column({ type: 'timestamp', nullable: true })
  signedAt: Date;

  @Column({ nullable: true })
  encryptedSignature: string;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
