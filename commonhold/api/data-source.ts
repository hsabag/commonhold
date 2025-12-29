import { DataSource } from 'typeorm';
import { User } from './src/app/models/user.entity';
import { Project } from './src/app/models/project.entity';
import { PurchaseGroup } from './src/app/models/purchase-group.entity';
import { GroupMembership } from './src/app/models/group-membership.entity';
import { Document } from './src/app/models/document.entity';
import { Payment } from './src/app/models/payment.entity';
import { Message } from './src/app/models/message.entity';
import { Notification } from './src/app/models/notification.entity';
import { AnalyticsReport } from './src/app/models/analytics-report.entity';

export const AppDataSource = new DataSource({
  type: 'postgres',
  host: 'localhost',
  port: 5432,
  username: 'postgres',
  password: 'postgres',
  database: 'commonhold',
  entities: [User, Project, PurchaseGroup, GroupMembership, Document, Payment, Message, Notification, AnalyticsReport],
  migrations: ['src/migrations/*.ts'],
  synchronize: false,
  logging: true,
});