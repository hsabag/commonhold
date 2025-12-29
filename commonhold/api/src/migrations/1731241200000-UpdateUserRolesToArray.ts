import { MigrationInterface, QueryRunner } from 'typeorm';

export class UpdateUserRolesToSeparateTable1731241200000 implements MigrationInterface {
  name = 'UpdateUserRolesToSeparateTable1731241200000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    // Create user_roles table
    await queryRunner.query(`
      CREATE TABLE "user_roles" (
        "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        "userId" uuid NOT NULL,
        "role" varchar NOT NULL,
        "isPrimary" boolean DEFAULT false,
        "assignedAt" TIMESTAMP NOT NULL DEFAULT now(),
        FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE CASCADE
      )
    `);

    // Create index for better performance
    await queryRunner.query(`
      CREATE INDEX "IDX_user_roles_userId" ON "user_roles" ("userId")
    `);

    // Migrate existing roles from user table to user_roles table
    await queryRunner.query(`
      INSERT INTO "user_roles" ("userId", "role", "isPrimary", "assignedAt")
      SELECT "id", COALESCE("role", 'buyer'), true, "createdAt"
      FROM "user"
      WHERE "role" IS NOT NULL
    `);

    // For users without roles, add default buyer role
    await queryRunner.query(`
      INSERT INTO "user_roles" ("userId", "role", "isPrimary", "assignedAt")
      SELECT "id", 'buyer', true, "createdAt"
      FROM "user"
      WHERE "role" IS NULL
    `);

    // Drop the old role column
    await queryRunner.query(`
      ALTER TABLE "user" DROP COLUMN "role"
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    // Add back the role column
    await queryRunner.query(`
      ALTER TABLE "user" ADD COLUMN "role" varchar
    `);

    // Migrate primary roles back to user table
    await queryRunner.query(`
      UPDATE "user" 
      SET "role" = ur."role"
      FROM "user_roles" ur
      WHERE "user"."id" = ur."userId" AND ur."isPrimary" = true
    `);

    // Drop the user_roles table
    await queryRunner.query(`
      DROP TABLE "user_roles"
    `);
  }
}