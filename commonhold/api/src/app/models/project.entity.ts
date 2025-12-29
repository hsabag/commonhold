import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';
import { User } from './user.entity';

export enum ProjectStatus {
  DRAFT = 'DRAFT',
  ACTIVE = 'ACTIVE',
  FOR_SALE = 'FOR_SALE',
  NEW = 'NEW',
  POPULAR = 'POPULAR',
  SOLD = 'SOLD',
  CANCELLED = 'CANCELLED'
}

export enum ProjectType {
  RESIDENTIAL = 'RESIDENTIAL',
  COMMERCIAL = 'COMMERCIAL',
  MIXED_USE = 'MIXED_USE',
  LAND = 'LAND'
}

@Entity()
export class Project {
  @ApiProperty({ description: 'Unique identifier for the project', example: 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa' })
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ApiProperty({ description: 'Project name', example: 'The Grand Residences' })
  @Column()
  name: string;

  @ApiProperty({ description: 'Project description', example: 'Luxury residential complex in downtown' })
  @Column('text')
  description: string;

  @ApiProperty({ description: 'Project location', example: 'Downtown' })
  @Column()
  location: string;

  @ApiProperty({ enum: ProjectStatus, description: 'Project status', example: ProjectStatus.FOR_SALE })
  @Column({
    type: 'enum',
    enum: ProjectStatus,
    default: ProjectStatus.DRAFT
  })
  status: ProjectStatus;

  @ApiProperty({ enum: ProjectType, description: 'Project type', example: ProjectType.RESIDENTIAL })
  @Column({
    type: 'enum',
    enum: ProjectType,
    default: ProjectType.RESIDENTIAL
  })
  type: ProjectType;

  @Column('decimal', { precision: 12, scale: 2, nullable: true })
  startingPrice: number;

  @Column({ nullable: true, default: 'USD' })
  currency: string;

  @Column('simple-array', { nullable: true })
  images: string[];

  @Column('simple-array', { nullable: true })
  media: string[];

  @Column('int', { default: 0 })
  totalUnits: number;

  @Column('int', { default: 0 })
  availableUnits: number;

  @ManyToOne(() => User)
  broker: User;

  @ManyToOne(() => User, { nullable: true })
  developer: User;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
