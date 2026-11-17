import { IsInt, Min } from 'class-validator';

export class UpdateAvatarDto {
  @IsInt({ message: 'El ID del avatar debe ser un número entero' })
  @Min(1, { message: 'El ID del avatar no es válido' })
  id_avatar: number;
}