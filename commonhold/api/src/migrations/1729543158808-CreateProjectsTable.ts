import { MigrationInterface, QueryRunner, Table } from 'typeorm';

export class CreateProjectsTable1729543158808 implements MigrationInterface {
  name = 'CreateProjectsTable1729543158808';

  public async up(queryRunner: QueryRunner): Promise<void> {
    // Create users table if it doesn't exist
    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "user" (
        "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        "name" varchar NOT NULL,
        "email" varchar NOT NULL UNIQUE,
        "phone" varchar,
        "role" varchar NOT NULL,
        "status" varchar DEFAULT 'active',
        "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
        "updatedAt" TIMESTAMP NOT NULL DEFAULT now()
      )
    `);

    // Create projects table
    await queryRunner.createTable(
      new Table({
        name: 'project',
        columns: [
          {
            name: 'id',
            type: 'uuid',
            isPrimary: true,
            generationStrategy: 'uuid',
            default: 'gen_random_uuid()',
          },
          {
            name: 'name',
            type: 'varchar',
            isNullable: false,
          },
          {
            name: 'description',
            type: 'text',
            isNullable: false,
          },
          {
            name: 'location',
            type: 'varchar',
            isNullable: false,
          },
          {
            name: 'status',
            type: 'enum',
            enum: ['DRAFT', 'ACTIVE', 'FOR_SALE', 'NEW', 'POPULAR', 'SOLD', 'CANCELLED'],
            default: "'DRAFT'",
          },
          {
            name: 'type',
            type: 'enum',
            enum: ['RESIDENTIAL', 'COMMERCIAL', 'MIXED_USE', 'LAND'],
            default: "'RESIDENTIAL'",
          },
          {
            name: 'startingPrice',
            type: 'decimal',
            precision: 12,
            scale: 2,
            isNullable: true,
          },
          {
            name: 'currency',
            type: 'varchar',
            isNullable: true,
            default: "'USD'",
          },
          {
            name: 'images',
            type: 'text',
            isNullable: true,
          },
          {
            name: 'media',
            type: 'text',
            isNullable: true,
          },
          {
            name: 'totalUnits',
            type: 'int',
            default: 0,
          },
          {
            name: 'availableUnits',
            type: 'int',
            default: 0,
          },
          {
            name: 'brokerId',
            type: 'uuid',
            isNullable: true,
          },
          {
            name: 'developerId',
            type: 'uuid',
            isNullable: true,
          },
          {
            name: 'createdAt',
            type: 'timestamp',
            default: 'CURRENT_TIMESTAMP',
          },
          {
            name: 'updatedAt',
            type: 'timestamp',
            default: 'CURRENT_TIMESTAMP',
          },
        ],
        foreignKeys: [
          {
            columnNames: ['brokerId'],
            referencedTableName: 'user',
            referencedColumnNames: ['id'],
            onDelete: 'SET NULL',
          },
          {
            columnNames: ['developerId'],
            referencedTableName: 'user',
            referencedColumnNames: ['id'],
            onDelete: 'SET NULL',
          },
        ],
        indices: [
          {
            name: 'IDX_PROJECT_STATUS',
            columnNames: ['status'],
          },
          {
            name: 'IDX_PROJECT_TYPE',
            columnNames: ['type'],
          },
          {
            name: 'IDX_PROJECT_LOCATION',
            columnNames: ['location'],
          },
        ],
      }),
      true
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.dropTable('project');
  }
}