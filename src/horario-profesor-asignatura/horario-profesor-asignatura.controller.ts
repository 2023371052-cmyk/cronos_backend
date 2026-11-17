import { Controller, Get, Post, Body, Patch, Param, Delete, Put, NotFoundException, BadRequestException } from '@nestjs/common';
import { HorarioProfesorAsignaturaService } from './horario-profesor-asignatura.service';
import { CreateHorarioDto } from './dto/create-horario.dto';
import { UpdateHorarioDto } from './dto/update-horario.dto';

@Controller('horario-profesor-asignatura')
export class HorarioProfesorAsignaturaController {
  constructor(private readonly service: HorarioProfesorAsignaturaService) {}

  @Post()
  create(@Body() dto: CreateHorarioDto) {
    return this.service.create(dto);
  }

  @Get()
  findAll() {
    return this.service.findAll();
  }

  @Get('grupos/formateados')
  getHorariosGruposFormateados() {
    return this.service.getHorariosGruposFormateados();
  }

  @Get('grupo/:id')
  getHorarioGrupoFormateado(@Param('id') id: string) {
    return this.service.getHorarioGrupoFormateado(+id);
  }

  @Get('grupo/:id/horarios')
  getHorariosPorGrupo(@Param('id') id: string) {
    return this.service.getHorariosPorGrupo(+id);
  }

  @Get('aula/:id')
  getHorariosPorAula(@Param('id') id: string) {
    return this.service.getHorariosPorAula(+id);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.service.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: UpdateHorarioDto) {
    return this.service.update(+id, dto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.service.remove(+id);
  }

  @Put('grupo/:id/publicar')
  publicarHorarioGrupo(
    @Param('id') id: string, 
    @Body('publicado') publicado: boolean
  ) {
    return this.service.publicarHorarioGrupo(+id, publicado);
  }

  @Put('publicar-todos')
  publicarTodosLosHorarios(@Body('publicado') publicado: boolean) {
    return this.service.publicarTodosLosHorarios(publicado);
  }

  @Get('profesores/publicados')
async getHorariosProfesoresPublicados() {
  return this.service.getHorariosProfesoresPublicados();
}

@Get('profesor/:id/publicado')
async getHorarioProfesorPublicado(@Param('id') id: string) {
  // 1. Validar que el ID sea un número antes de hacer nada
  const idNumerico = parseInt(id, 10);
  if (isNaN(idNumerico)) {
    throw new BadRequestException('El ID proporcionado no es un número válido (NaN).');
  }

  // 2. Intentar buscar asumiendo que es ID de PROFESOR
  let data = await this.service.getHorarioProfesorPublicado(idNumerico);

  // 3. LA MAGIA: Si no hay data, intentamos buscarlo tratando el ID como ID_USUARIO
  // 3. LA MAGIA: Si no hay data, intentamos buscarlo tratando el ID como ID_USUARIO
if (!data) {
  // Declaramos la variable como 'any' para que no marque error al usarla abajo
  const profesorEncontrado: any = await this.service.findProfesorByUserId(idNumerico);
  
  if (profesorEncontrado && profesorEncontrado.id) {
    // Ahora usamos la nueva variable que ya sabe que puede tener cualquier propiedad
    data = await this.service.getHorarioProfesorPublicado(profesorEncontrado.id);
  }
}

  // 4. Si después de todo sigue sin haber nada, lanzamos un 404 limpio
  if (!data) {
    throw new NotFoundException('No se encontró horario publicado para este docente.');
  }

  return data;
}
}