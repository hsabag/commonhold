import { Controller, Get, Post, Body, Param } from '@nestjs/common';
import { AnalyticsReport } from '../models/analytics-report.entity';
import { AnalyticsReportService } from '../services/analytics-report.service';

@Controller('analytics-reports')
export class AnalyticsReportController {
  constructor(private readonly reportService: AnalyticsReportService) {}

  @Get()
  findAll() {
    return this.reportService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.reportService.findOne(id);
  }

  @Post()
  create(@Body() report: Partial<AnalyticsReport>) {
    return this.reportService.create(report);
  }
}
