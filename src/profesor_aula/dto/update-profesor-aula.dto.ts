import { PartialType } from '@nestjs/mapped-types';
import { CreateProfesorAulaDto } from './create-profesor-aula.dto';
import { IsOptional, IsNumber } from 'class-validator';


export class UpdateProfesorAulaDto extends PartialType(CreateProfesorAulaDto) {
  @IsOptional()
  @IsNumber()
  id_profesor_asignatura?: number;
}