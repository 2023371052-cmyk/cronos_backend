import {
  IsString, IsEmail, IsOptional, MinLength, IsBoolean, IsInt,
  Matches, IsArray,
} from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateProfesorDto {
  @ApiProperty()
  @IsString()
  @MinLength(2)
  nombre!: string;

  @IsString()
  @IsOptional()
  apellido_paterno?: string;

  @IsString()
  @IsOptional()
  apellido_materno?: string;

  @IsEmail()
  correo_electronico!: string;

  @IsString()
  @IsOptional()
  telefono?: string;

  @IsString()
  @IsOptional()
  titulo?: string;

  @ApiProperty({ default: false })
  @IsBoolean()
  @IsOptional()
  es_psicologo?: boolean;

  @ApiProperty({ required: false })
  @IsInt()
  @IsOptional()
  id_division?: number;

  @ApiProperty({ type: [Number], required: false })
  @IsArray()
  @IsInt({ each: true })
  @IsOptional()
  id_turnos?: number[];

  @ApiProperty({ required: false, default: '#3ABEF9' })
  @IsString()
  @IsOptional()
  @Matches(/^#([0-9A-Fa-f]{6})$/, {
    message: 'color_calendario debe ser un HEX válido (#RRGGBB)',
  })
  color_calendario?: string;
}