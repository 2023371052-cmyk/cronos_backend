import { IsNumber, IsOptional } from 'class-validator';

export class CreateProfesorAulaDto {
  @IsNumber()
  id_profesor!: number;

  @IsNumber()
  id_periodo!: number;

  @IsNumber()
  id_aula!: number;

  @IsOptional()
  @IsNumber()
  id_asignatura?: number;

  @IsOptional()
  @IsNumber()
  id_profesor_asignatura?: number; // 👈 ¡Agrega esta línea aquí!
}