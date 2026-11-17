import { IsNotEmpty, IsNumber, IsString, IsDateString, Min, MaxLength, IsOptional } from 'class-validator';

export class CreateAsesoriaDto {
  @IsNumber()
  @IsNotEmpty()
  @Min(1)
  id_profesor: number;

  @IsNumber()
  @IsNotEmpty()
  @Min(1)
  id_asignatura: number;

  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  tema_duda: string;

  @IsDateString()
  @IsNotEmpty()
  fecha_asesoria: string;

  @IsString()
  @IsNotEmpty()
  hora_asesoria: string;

  @IsNumber()
  @IsOptional()
  id_estudiante?: number;
}