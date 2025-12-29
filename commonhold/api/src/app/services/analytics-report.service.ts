import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { AnalyticsReport } from '../models/analytics-report.entity';

@Injectable()
export class AnalyticsReportService {
  constructor(
    @InjectRepository(AnalyticsReport)
    private readonly reportRepository: Repository<AnalyticsReport>
  ) {}

  findAll(): Promise<AnalyticsReport[]> {
    return this.reportRepository.find();
  }

  findOne(id: string): Promise<AnalyticsReport> {
    return this.reportRepository.findOneBy({ id });
  }

  create(report: Partial<AnalyticsReport>): Promise<AnalyticsReport> {
    const newReport = this.reportRepository.create(report);
    return this.reportRepository.save(newReport);
  }
}
