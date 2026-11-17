import { PartialType } from '@nestjs/swagger';
import { CreateCitaPsicologicaDto } from './create-cita-psicologica.dto';
import { IsEnum, IsNotEmpty } from 'class-validator';
import { EstadoCita } from '../entities/cita-psicologica.entity';

export class UpdateCitaPsicologicaDto extends PartialType(CreateCitaPsicologicaDto) {
  @IsEnum(EstadoCita)
  @IsNotEmpty()
  estado!: EstadoCita; 
}