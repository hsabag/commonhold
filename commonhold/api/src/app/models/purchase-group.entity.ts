import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, ManyToMany, OneToMany, JoinTable, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { Project } from './project.entity';
import { User } from './user.entity';
import { GroupMembership } from './group-membership.entity';

@Entity()
export class PurchaseGroup {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ default: 'Untitled Group' })
  name: string;

  @ManyToOne(() => Project)
  project: Project;

  @ManyToOne(() => User)
  broker: User;

  @ManyToOne(() => User, { nullable: true })
  developer: User;

  @Column({ default: 'active' })
  status: string;

  @Column({ type: 'int', default: 1 })
  minParticipants: number;

  @Column('text', { nullable: true })
  terms: string;

  @Column({ type: 'timestamp', nullable: true })
  deadline: Date;

  @ManyToMany(() => User)
  @JoinTable()
  participants: User[];

  @OneToMany(() => GroupMembership, membership => membership.group)
  memberships: GroupMembership[];

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
