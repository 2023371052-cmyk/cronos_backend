// src/asignatura/asignatura.module.ts

import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AsignaturaService } from './asignatura.service';
import { AsignaturaController } from './asignatura.controller';
import { Asignatura } from './entities/asignatura.entity'; 
import { Division } from '../division/entities/division.entity'; // 👈 1. Importa la entidad Division

@Module({
  imports: [
    TypeOrmModule.forFeature([Asignatura, Division]), // 👈 2. Agrégala aquí dentro
  ],
  controllers: [AsignaturaController],
  providers: [AsignaturaService],
  exports: [AsignaturaService, TypeOrmModule]
})
export class AsignaturaModule {}