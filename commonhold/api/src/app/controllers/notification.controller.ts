import { Controller, Get, Post, Body, Param } from '@nestjs/common';
import { Notification } from '../models/notification.entity';
import { NotificationService } from '../services/notification.service';

@Controller('notifications')
export class NotificationController {
  constructor(private readonly notificationService: NotificationService) {}

  @Get()
  findAll() {
    return this.notificationService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.notificationService.findOne(id);
  }

  @Post()
  create(@Body() notification: Partial<Notification>) {
    return this.notificationService.create(notification);
  }
}
