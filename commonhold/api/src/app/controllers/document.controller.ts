import { Controller, Get, Post, Body, Param } from '@nestjs/common';
import { Document } from '../models/document.entity';
import { DocumentService } from '../services/document.service';

@Controller('documents')
export class DocumentController {
  constructor(private readonly documentService: DocumentService) {}

  @Get()
  findAll() {
    return this.documentService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.documentService.findOne(id);
  }

  @Post()
  create(@Body() document: Partial<Document>) {
    return this.documentService.create(document);
  }
}
