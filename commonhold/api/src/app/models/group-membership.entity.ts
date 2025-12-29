import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { PurchaseGroup } from './purchase-group.entity';
import { User } from './user.entity';

export enum MembershipStatus {
  PENDING = 'PENDING',
  APPROVED = 'APPROVED', 
  REJECTED = 'REJECTED',
  WITHDRAWN = 'WITHDRAWN'
}

@Entity()
export class GroupMembership {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => PurchaseGroup, purchaseGroup => purchaseGroup.memberships)
  group: PurchaseGroup;

  @ManyToOne(() => User)
  buyer: User;

  @ManyToOne(() => User, { nullable: true })
  approvedBy: User;

  @Column({
    type: 'enum',
    enum: MembershipStatus,
    default: MembershipStatus.PENDING
  })
  status: MembershipStatus;

  @Column('text', { nullable: true })
  applicationMessage: string;

  @Column('text', { nullable: true })
  rejectionReason: string;

  @Column({ type: 'timestamp', nullable: true })
  approvedAt: Date;

  @CreateDateColumn()
  appliedAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}