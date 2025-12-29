import { MigrationInterface, QueryRunner, TableColumn } from 'typeorm';

export class AddNameToPurchaseGroup1730289600000 implements MigrationInterface {
  name = 'AddNameToPurchaseGroup1730289600000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    // First, add the column as nullable
    await queryRunner.addColumn('purchase_group', new TableColumn({
      name: 'name',
      type: 'varchar',
      isNullable: true
    }));

    // Update existing records to have a default name
    await queryRunner.query(`
      UPDATE purchase_group 
      SET name = 'Untitled Group' 
      WHERE name IS NULL
    `);

    // Now make the column NOT NULL with a default
    await queryRunner.changeColumn('purchase_group', 'name', new TableColumn({
      name: 'name',
      type: 'varchar',
      isNullable: false,
      default: "'Untitled Group'"
    }));
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.dropColumn('purchase_group', 'name');
  }
}