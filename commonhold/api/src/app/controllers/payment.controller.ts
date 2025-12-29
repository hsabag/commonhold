import { Controller, Get, Post, Body, Param } from '@nestjs/common';
import { Payment } from '../models/payment.entity';
import { PaymentService } from '../services/payment.service';

@Controller('payments')
export class PaymentController {
  constructor(private readonly paymentService: PaymentService) {}

  @Get()
  findAll() {
    return this.paymentService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.paymentService.findOne(id);
  }

  @Post()
  create(@Body() payment: Partial<Payment>) {
    return this.paymentService.create(payment);
  }
}
