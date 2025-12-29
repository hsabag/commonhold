import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { User } from './models/user.entity';
import { Project } from './models/project.entity';
import { PurchaseGroup } from './models/purchase-group.entity';
import { GroupMembership } from './models/group-membership.entity';
import { Document } from './models/document.entity';
import { Payment } from './models/payment.entity';
import { Message } from './models/message.entity';
import { Notification } from './models/notification.entity';
import { AnalyticsReport } from './models/analytics-report.entity';
import { UserController } from './controllers/user.controller';
import { ProjectController } from './controllers/project.controller';
import { PurchaseGroupController } from './controllers/purchase-group.controller';
import { GroupMembershipController } from './controllers/group-membership.controller';
import { DocumentController } from './controllers/document.controller';
import { PaymentController } from './controllers/payment.controller';
import { MessageController } from './controllers/message.controller';
import { NotificationController } from './controllers/notification.controller';
import { AnalyticsReportController } from './controllers/analytics-report.controller';
import { TestController } from './controllers/test.controller';
import { AuthController } from './controllers/auth.controller';
import { UserService } from './services/user.service';
import { ProjectService } from './services/project.service';
import { PurchaseGroupService } from './services/purchase-group.service';
import { GroupMembershipService } from './services/group-membership.service';
import { DocumentService } from './services/document.service';
import { PaymentService } from './services/payment.service';
import { MessageService } from './services/message.service';
import { NotificationService } from './services/notification.service';
import { AnalyticsReportService } from './services/analytics-report.service';
import { AuthService } from './services/auth.service';
import { GoogleAuthService } from './services/google-auth.service';
import { SeedService } from './services/seed.service';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.POSTGRES_HOST || 'localhost',
      port: parseInt(process.env.POSTGRES_PORT, 10) || 5432,
      username: process.env.POSTGRES_USER || 'postgres',
      password: process.env.POSTGRES_PASSWORD || 'postgres',
      database: process.env.POSTGRES_DB || 'commonhold',
      entities: [User, Project, PurchaseGroup, GroupMembership, Document, Payment, Message, Notification, AnalyticsReport],
      synchronize: true,
    }),
    TypeOrmModule.forFeature([User, Project, PurchaseGroup, GroupMembership, Document, Payment, Message, Notification, AnalyticsReport]),
  ],
  controllers: [
    AppController,
    UserController,
    ProjectController,
    PurchaseGroupController,
    GroupMembershipController,
    DocumentController,
    PaymentController,
    MessageController,
    NotificationController,
    AnalyticsReportController,
    AuthController,
    TestController,
  ],
  providers: [
    AppService,
    UserService,
    ProjectService,
    PurchaseGroupService,
    GroupMembershipService,
    DocumentService,
    PaymentService,
    MessageService,
    NotificationService,
    AnalyticsReportService,
    AuthService,
    GoogleAuthService,
    SeedService,
  ],
})
export class AppModule {}
