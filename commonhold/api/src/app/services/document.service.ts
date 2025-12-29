import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Document } from '../models/document.entity';

@Injectable()
export class DocumentService {
  constructor(
    @InjectRepository(Document)
    private readonly documentRepository: Repository<Document>
  ) {}

  findAll(): Promise<Document[]> {
    return this.documentRepository.find();
  }

  findOne(id: string): Promise<Document> {
    return this.documentRepository.findOneBy({ id });
  }

  create(document: Partial<Document>): Promise<Document> {
    const newDocument = this.documentRepository.create(document);
    return this.documentRepository.save(newDocument);
  }
}
