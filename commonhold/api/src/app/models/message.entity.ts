import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn } from 'typeorm';
import { User } from './user.entity';
import { PurchaseGroup } from './purchase-group.entity';
import { Project } from './project.entity';

@Entity()
export class Message {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => User)
  sender: User;

  @ManyToOne(() => User, { nullable: true })
  receiver: User;

  @ManyToOne(() => PurchaseGroup, { nullable: true })
  group: PurchaseGroup;

  @ManyToOne(() => Project, { nullable: true })
  project: Project;

  @Column('text')
  content: string;

  @Column({ default: 'chat' })
  type: string;

  @CreateDateColumn()
  createdAt: Date;
}
