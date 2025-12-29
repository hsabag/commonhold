import { MigrationInterface, QueryRunner } from 'typeorm';

export class SeedProjects1729543200000 implements MigrationInterface {
  name = 'SeedProjects1729543200000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    // Insert sample users first
    await queryRunner.query(`
      INSERT INTO "user" (id, name, email, role) VALUES
        ('11111111-1111-1111-1111-111111111111', 'John Broker', 'john.broker@example.com', 'broker'),
        ('22222222-2222-2222-2222-222222222222', 'Jane Developer', 'jane.developer@example.com', 'developer'),
        ('33333333-3333-3333-3333-333333333333', 'Mike Smith', 'mike.broker@example.com', 'broker')
      ON CONFLICT (email) DO NOTHING;
    `);

    // Insert sample projects
    await queryRunner.query(`
      INSERT INTO "project" (
        id, name, description, location, status, type, "startingPrice", currency, 
        images, "totalUnits", "availableUnits", "brokerId", "developerId"
      ) VALUES
        (
          'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa',
          'The Grand Residences',
          'Luxury residential complex in the heart of downtown featuring modern amenities, panoramic city views, and premium finishes. Perfect for urban professionals seeking sophisticated living.',
          'Downtown',
          'FOR_SALE',
          'RESIDENTIAL',
          500000,
          'USD',
          'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80,https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
          150,
          75,
          '11111111-1111-1111-1111-111111111111',
          '22222222-2222-2222-2222-222222222222'
        ),
        (
          'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb',
          'Oceanfront Villas',
          'Exclusive beachfront villas with private beach access, infinity pools, and breathtaking ocean views. Limited collection of premium waterfront properties.',
          'Coastal',
          'NEW',
          'RESIDENTIAL',
          1200000,
          'USD',
          'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80,https://images.unsplash.com/photo-1570129477492-45c003edd2be?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
          25,
          15,
          '33333333-3333-3333-3333-333333333333',
          '22222222-2222-2222-2222-222222222222'
        ),
        (
          'cccccccc-cccc-cccc-cccc-cccccccccccc',
          'Cityscape Lofts',
          'Contemporary loft-style apartments in a converted historic building. High ceilings, exposed brick, and industrial design elements create unique living spaces.',
          'Midtown',
          'POPULAR',
          'RESIDENTIAL',
          750000,
          'USD',
          'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80,https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
          80,
          35,
          '11111111-1111-1111-1111-111111111111',
          '22222222-2222-2222-2222-222222222222'
        ),
        (
          'dddddddd-dddd-dddd-dddd-dddddddddddd',
          'Suburban Gardens',
          'Family-friendly townhomes in a peaceful suburban setting. Spacious layouts, private gardens, and access to top-rated schools make this perfect for growing families.',
          'Suburbs',
          'ACTIVE',
          'RESIDENTIAL',
          400000,
          'USD',
          'https://images.unsplash.com/photo-1570129477492-45c003edd2be?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80,https://images.unsplash.com/photo-1580587771525-78b9dba3b914?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
          200,
          120,
          '33333333-3333-3333-3333-333333333333',
          '22222222-2222-2222-2222-222222222222'
        ),
        (
          'eeeeeeee-eeee-eeee-eeee-eeeeeeeeeeee',
          'Metro Business Center',
          'Modern commercial office space in the central business district. State-of-the-art facilities, flexible floor plans, and excellent transportation connections.',
          'Business District',
          'FOR_SALE',
          'COMMERCIAL',
          2500000,
          'USD',
          'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
          50,
          25,
          '11111111-1111-1111-1111-111111111111',
          '22222222-2222-2222-2222-222222222222'
        )
      ON CONFLICT (id) DO NOTHING;
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DELETE FROM "project" WHERE id IN (
      'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa',
      'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb',
      'cccccccc-cccc-cccc-cccc-cccccccccccc',
      'dddddddd-dddd-dddd-dddd-dddddddddddd',
      'eeeeeeee-eeee-eeee-eeee-eeeeeeeeeeee'
    )`);

    await queryRunner.query(`DELETE FROM "user" WHERE id IN (
      '11111111-1111-1111-1111-111111111111',
      '22222222-2222-2222-2222-222222222222',
      '33333333-3333-3333-3333-333333333333'
    )`);
  }
}