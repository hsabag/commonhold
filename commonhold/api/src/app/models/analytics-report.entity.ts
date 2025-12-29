import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn } from 'typeorm';
import { User } from './user.entity';

@Entity()
export class AnalyticsReport {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => User)
  broker: User;

  @Column()
  type: string;

  @Column('json')
  data: any;

  @CreateDateColumn()
  createdAt: Date;
}
