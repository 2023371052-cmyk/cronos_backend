import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProfesorController } from './profesor.controller';
import { ProfesorService } from './profesor.service';
import { Profesor } from './entities/profesor.entity';
import { Usuario } from '../auth/entities/usuario.entity';
import { Division } from '../division/entities/division.entity';
import { Turno } from '../turno/entities/turno.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Profesor, Usuario, Division, Turno])],
  controllers: [ProfesorController],
  providers: [ProfesorService],
  exports: [ProfesorService],
})
export class ProfesorModule {}