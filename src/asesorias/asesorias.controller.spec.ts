import { Controller, Get, Post, Body, UseGuards, Request, Param } from '@nestjs/common';
import { AsesoriasService } from './asesorias.service';
import { CreateAsesoriaDto } from './dto/create-asesoria.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard'; // 👈 Revisa que esta ruta a tu Guard sea la correcta

@Controller('asesorias')
export class AsesoriasController {
  constructor(private readonly asesoriasService: AsesoriasService) {}

  @UseGuards(JwtAuthGuard)
  @Post('agendar')
  async create(@Request() req: any, @Body() createAsesoriaDto: CreateAsesoriaDto) {
    // req.user.id viene del token JWT
    return await this.asesoriasService.create(req.user.id, createAsesoriaDto);
  }

  @UseGuards(JwtAuthGuard)
  @Get('mis-asesorias')
  async findAll(@Request() req: any) {
    return await this.asesoriasService.findByStudent(req.user.id);
  }
}