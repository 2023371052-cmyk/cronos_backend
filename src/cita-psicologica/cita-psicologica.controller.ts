// src/cita-psicologica/cita-psicologica.controller.ts
import { Controller, Post, Get, Body, Patch, Param, UseGuards, Request, Delete, HttpCode, HttpStatus, ParseIntPipe } from '@nestjs/common';
import { CitaPsicologicaService } from './cita-psicologica.service';
import { CreateCitaPsicologicaDto } from './dto/create-cita-psicologica.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('citas-psicologia')
@UseGuards(JwtAuthGuard)
export class CitaPsicologicaController {
  constructor(private readonly service: CitaPsicologicaService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  async agendar(@Request() req, @Body() dto: CreateCitaPsicologicaDto) {
    return this.service.create(req.user.id, dto);
  }

  @Get('mis-citas')
  async getMisCitas(@Request() req) {
    const role = req.user.rol;
    return this.service.findAllByUserId(req.user.id, role);
  }

  @Get('profesor/:id')
  async getCitasByProfesor(@Param('id', ParseIntPipe) idProfesor: number) {
    console.log(`📡 Buscando citas para el psicólogo ID: ${idProfesor}`);
    return this.service.findAllByUserId(idProfesor, 'profesor');
  }

  @Patch(':id/finalizar')
  async finalizarCita(
    @Param('id', ParseIntPipe) id: number,
    @Request() req
  ) {
    return this.service.updateEstado(id, req.user.id, 'finalizada');
  }

  @Delete(':id')
  @HttpCode(HttpStatus.OK)
  async eliminarCita(@Param('id', ParseIntPipe) id: number) {
    return this.service.eliminar(id);
  }
}