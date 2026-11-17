import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AsesoriasController } from './asesorias.controller';
import { AsesoriasService } from './asesorias.service';
import { Asesoria } from './entities/asesoria.entity';
import { Estudiante } from '../estudiantes/entities/estudiante.entity';
import { Profesor } from '../profesor/entities/profesor.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([Asesoria, Estudiante, Profesor])
  ],
  controllers: [AsesoriasController],
  providers: [AsesoriasService],
  exports: [AsesoriasService]
})
export class AsesoriasModule {}