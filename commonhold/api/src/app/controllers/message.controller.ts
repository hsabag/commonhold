import { Controller, Get, Post, Body, Param } from '@nestjs/common';
import { Message } from '../models/message.entity';
import { MessageService } from '../services/message.service';

@Controller('messages')
export class MessageController {
  constructor(private readonly messageService: MessageService) {}

  @Get()
  findAll() {
    return this.messageService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.messageService.findOne(id);
  }

  @Post()
  create(@Body() message: Partial<Message>) {
    return this.messageService.create(message);
  }
}
