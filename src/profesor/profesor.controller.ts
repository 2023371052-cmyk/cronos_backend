import {
  Controller, Get, Post, Body, Patch, Param, Delete,
  ParseIntPipe, HttpCode, UploadedFile, UseInterceptors,
  HttpException, HttpStatus, UseGuards, Request, Res,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { AuthGuard } from '@nestjs/passport';
import type { Response } from 'express';
import { ApiTags, ApiOperation, ApiConsumes, ApiBody } from '@nestjs/swagger';
import { ProfesorService, AdminContext } from './profesor.service';
import { CreateProfesorDto } from './dto/create-profesor.dto';
import { UpdateProfesorDto } from './dto/update-profesor.dto';

@ApiTags('profesores')
@Controller('profesores')
@UseGuards(AuthGuard('jwt'))
export class ProfesorController {
  constructor(private readonly profesorService: ProfesorService) {}

  private ctx(req: any): AdminContext {
    return {
      id: req.user.id,
      rol: req.user.rol,
      id_division: req.user.id_division,
      id_turno: req.user.id_turno,
    };
  }

  @Get('plantilla')
  @ApiOperation({ summary: 'Descarga la plantilla Excel para importar profesores.' })
  async descargarPlantilla(@Request() req: any, @Res() res: Response) {
    const buffer = await this.profesorService.generarPlantillaExcel(this.ctx(req));
    res.set({
      'Content-Type':
        'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      'Content-Disposition': 'attachment; filename="plantilla_profesores.xlsx"',
      'Content-Length': buffer.length.toString(),
    });
    res.end(buffer);
  }

  @Post('importar')
  @HttpCode(200)
  @UseInterceptors(FileInterceptor('file'))
  @ApiOperation({ summary: 'Importa profesores desde Excel.' })
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    schema: {
      type: 'object',
      properties: { file: { type: 'string', format: 'binary' } },
    },
  })
  async importarExcel(
    @UploadedFile() file: { buffer: Buffer; originalname: string; mimetype: string },
    @Request() req: any,
  ) {
    if (!file) {
      throw new HttpException('No se ha proporcionado ningún archivo', HttpStatus.BAD_REQUEST);
    }
    try {
      const resultado = await this.profesorService.importarDesdeExcel(
        file.buffer,
        this.ctx(req),
      );
      return { message: 'Archivo importado', data: resultado };
    } catch (error) {
      const mensaje = error instanceof Error ? error.message : 'Error al procesar el archivo';
      throw new HttpException(mensaje, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  @Get('psicologos')
  @ApiOperation({ summary: 'Obtiene docentes habilitados para citas psicológicas.' })
  findAllPsicologos(@Request() req: any) {
    return this.profesorService.findAllPsicologos(this.ctx(req));
  }

  @Post()
  @HttpCode(201)
  @ApiOperation({ summary: 'Crea un nuevo registro de profesor.' })
  create(@Body() dto: CreateProfesorDto, @Request() req: any) {
    return this.profesorService.create(dto, this.ctx(req));
  }

  @Get()
  @ApiOperation({ summary: 'Obtiene el listado de profesores (filtrado por admin).' })
  findAll(@Request() req: any) {
    return this.profesorService.findAll(this.ctx(req));
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtiene un profesor por su ID.' })
  findOne(@Param('id', ParseIntPipe) id: number, @Request() req: any) {
    return this.profesorService.findOne(id, this.ctx(req));
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Actualiza campos de un profesor existente.' })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateProfesorDto,
    @Request() req: any,
  ) {
    return this.profesorService.update(id, dto, this.ctx(req));
  }

  @Delete(':id')
  @HttpCode(204)
  @ApiOperation({ summary: 'Elimina un profesor por su ID.' })
  remove(@Param('id', ParseIntPipe) id: number, @Request() req: any) {
    return this.profesorService.remove(id, this.ctx(req));
  }
}