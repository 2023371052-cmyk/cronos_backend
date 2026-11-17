import { IsNotEmpty, IsNumber, IsString, IsOptional, Min } from 'class-validator';

export class CreateCitaPsicologicaDto {
  @IsNumber()
  @IsNotEmpty()
  @Min(1)
  id_profesor: number;

  @IsString()
  @IsNotEmpty()
  fecha_cita: string;

  @IsString()
  @IsOptional()
  motivo_consulta?: string;

  @IsNumber()
  @IsNotEmpty()
  id_estudiante: number;
}