import { Injectable, OnModuleInit } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User, UserRole } from '../models/user.entity';
import { Project, ProjectStatus, ProjectType } from '../models/project.entity';
import { PurchaseGroup } from '../models/purchase-group.entity';

@Injectable()
export class SeedService implements OnModuleInit {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    @InjectRepository(Project)
    private readonly projectRepository: Repository<Project>,
    @InjectRepository(PurchaseGroup)
    private readonly purchaseGroupRepository: Repository<PurchaseGroup>,
  ) {}

  async onModuleInit() {
    await this.seedData();
    await this.seedBuyerUsers();
    await this.updateExistingPurchaseGroups();
  }

  private async seedData() {
    try {
      // Check if data already exists
      const userCount = await this.userRepository.count();
      if (userCount > 0) {
        console.log('Database already seeded, skipping...');
        return;
      }

      console.log('Seeding database with initial data...');

      // Create sample users
      const users = await this.userRepository.save([
        {
          id: '11111111-1111-1111-1111-111111111111',
          name: 'John Broker',
          email: 'john.broker@example.com',
          role: 'broker',
          phone: '+1-555-0101',
        },
        {
          id: '22222222-2222-2222-2222-222222222222',
          name: 'Jane Developer',
          email: 'jane.developer@example.com',
          role: 'developer',
          phone: '+1-555-0102',
        },
        {
          id: '33333333-3333-3333-3333-333333333333',
          name: 'Mike Smith',
          email: 'mike.broker@example.com',
          role: 'broker',
          phone: '+1-555-0103',
        },
        {
          id: '44444444-4444-4444-4444-444444444444',
          name: 'Alice Johnson',
          email: 'alice.buyer@example.com',
          role: 'buyer',
          phone: '+1-555-0104',
        },
        {
          id: '55555555-5555-5555-5555-555555555555',
          name: 'Bob Wilson',
          email: 'bob.buyer@example.com',
          role: 'buyer',
          phone: '+1-555-0105',
        },
        {
          id: '66666666-6666-6666-6666-666666666666',
          name: 'Carol Davis',
          email: 'carol.buyer@example.com',
          role: 'buyer',
          phone: '+1-555-0106',
        },
      ]);

      // Create sample projects
      await this.projectRepository.save([
        {
          id: 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa',
          name: 'The Grand Residences',
          description: 'Luxury residential complex in the heart of downtown featuring modern amenities, panoramic city views, and premium finishes. Perfect for urban professionals seeking sophisticated living.',
          location: 'Downtown',
          status: ProjectStatus.FOR_SALE,
          type: ProjectType.RESIDENTIAL,
          startingPrice: 500000,
          currency: 'USD',
          images: [
            'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
          ],
          totalUnits: 150,
          availableUnits: 75,
          broker: users[0],
          developer: users[1],
        },
        {
          id: 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb',
          name: 'Oceanfront Villas',
          description: 'Exclusive beachfront villas with private beach access, infinity pools, and breathtaking ocean views. Limited collection of premium waterfront properties.',
          location: 'Coastal',
          status: ProjectStatus.NEW,
          type: ProjectType.RESIDENTIAL,
          startingPrice: 1200000,
          currency: 'USD',
          images: [
            'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            'https://images.unsplash.com/photo-1570129477492-45c003edd2be?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
          ],
          totalUnits: 25,
          availableUnits: 15,
          broker: users[2],
          developer: users[1],
        },
        {
          id: 'cccccccc-cccc-cccc-cccc-cccccccccccc',
          name: 'Cityscape Lofts',
          description: 'Contemporary loft-style apartments in a converted historic building. High ceilings, exposed brick, and industrial design elements create unique living spaces.',
          location: 'Midtown',
          status: ProjectStatus.POPULAR,
          type: ProjectType.RESIDENTIAL,
          startingPrice: 750000,
          currency: 'USD',
          images: [
            'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
          ],
          totalUnits: 80,
          availableUnits: 35,
          broker: users[0],
          developer: users[1],
        },
        {
          id: 'dddddddd-dddd-dddd-dddd-dddddddddddd',
          name: 'Suburban Gardens',
          description: 'Family-friendly townhomes in a peaceful suburban setting. Spacious layouts, private gardens, and access to top-rated schools make this perfect for growing families.',
          location: 'Suburbs',
          status: ProjectStatus.ACTIVE,
          type: ProjectType.RESIDENTIAL,
          startingPrice: 400000,
          currency: 'USD',
          images: [
            'https://images.unsplash.com/photo-1570129477492-45c003edd2be?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
          ],
          totalUnits: 200,
          availableUnits: 120,
          broker: users[2],
          developer: users[1],
        },
        {
          id: 'eeeeeeee-eeee-eeee-eeee-eeeeeeeeeeee',
          name: 'Metro Business Center',
          description: 'Modern commercial office space in the central business district. State-of-the-art facilities, flexible floor plans, and excellent transportation connections.',
          location: 'Business District',
          status: ProjectStatus.FOR_SALE,
          type: ProjectType.COMMERCIAL,
          startingPrice: 2500000,
          currency: 'USD',
          images: [
            'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
          ],
          totalUnits: 50,
          availableUnits: 25,
          broker: users[0],
          developer: users[1],
        },
      ]);

      console.log('Database seeded successfully');
    } catch (error) {
      console.error('Error seeding database:', error);
    }
  }

  private async seedBuyerUsers() {
    try {
      // Check if buyer users already exist
      const existingBuyers = await this.userRepository.find({ where: { role: 'buyer' } });
      if (existingBuyers.length > 0) {
        console.log('Buyer users already exist, skipping buyer seeding...');
        return;
      }

      console.log('Adding buyer users...');

      // Create buyer users
      await this.userRepository.save([
        {
          id: '44444444-4444-4444-4444-444444444444',
          name: 'Alice Johnson',
          email: 'alice.buyer@example.com',
          role: 'buyer',
          phone: '+1-555-0104',
        },
        {
          id: '55555555-5555-5555-5555-555555555555',
          name: 'Bob Wilson',
          email: 'bob.buyer@example.com',
          role: 'buyer',
          phone: '+1-555-0105',
        },
        {
          id: '66666666-6666-6666-6666-666666666666',
          name: 'Carol Davis',
          email: 'carol.buyer@example.com',
          role: 'buyer',
          phone: '+1-555-0106',
        },
      ]);

      console.log('Buyer users created successfully');
    } catch (error) {
      console.error('Error seeding buyer users:', error);
    }
  }

  private async updateExistingPurchaseGroups() {
    try {
      // Update any existing purchase groups that don't have a name
      const groupsWithoutNames = await this.purchaseGroupRepository
        .createQueryBuilder('purchaseGroup')
        .where('purchaseGroup.name IS NULL OR purchaseGroup.name = \'\'')
        .getMany();

      if (groupsWithoutNames.length > 0) {
        console.log(`Updating ${groupsWithoutNames.length} purchase groups with default names...`);
        
        for (const group of groupsWithoutNames) {
          group.name = 'Untitled Group';
          await this.purchaseGroupRepository.save(group);
        }
        
        console.log('Purchase groups updated successfully');
      }
    } catch (error) {
      console.error('Error updating existing purchase groups:', error);
    }
  }
}