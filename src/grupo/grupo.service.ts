// src/grupo/grupo.service.ts

import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as XLSX from 'xlsx';
import { Grupo } from './entities/grupo.entity';
import { CreateGrupoDto } from './dto/create-grupo.dto';
import { UpdateGrupoDto } from './dto/update-grupo.dto';

@Injectable()
export class GrupoService {
  constructor(
    @InjectRepository(Grupo)
    private readonly grupoRepository: Repository<Grupo>,
  ) {}

  // CREATE (Corregido: Mapeo explícito de snake_case a camelCase)
  async create(createGrupoDto: CreateGrupoDto): Promise<Grupo> {
    const { 
        nombre, abreviatura, grado, 
        id_turno, id_division, tutor_id,
        color_identificador 
    } = createGrupoDto;
    
    const grupoData: Partial<Grupo> = {
        nombre, 
        abreviatura, 
        grado,
        id_turno, 
        id_division, 
        ...(tutor_id ? { tutorId: tutor_id } : {}),
        colorIdentificador: color_identificador,
    };

    const grupo = this.grupoRepository.create(grupoData);
    return this.grupoRepository.save(grupo);
  }

  // Método para importar grupos de forma masiva desde un archivo Excel
  async importarDesdeExcel(buffer: Buffer) {
    const workbook = XLSX.read(buffer, { type: 'buffer' });
    const sheetName = workbook.SheetNames[0];
    const sheet = workbook.Sheets[sheetName];
    const filas: any[] = XLSX.utils.sheet_to_json(sheet);

    let totalInsertados = 0;
    let omitidos = 0;

    for (const fila of filas) {
      const nombre = fila['Nombre'] || fila['nombre'];
      const abreviatura = fila['Abreviatura'] || fila['abreviatura'] || nombre;
      const grado = Number(fila['Grado'] || fila['grado']) || 1;
      const id_turno = Number(fila['Id Turno'] || fila['id_turno'] || fila['Turno ID']) || 1;
      const id_division = Number(fila['Id Division'] || fila['id_division'] || fila['Division ID']) || 1;
      
      const tutorRaw = fila['Tutor ID'] || fila['tutor_id'] || fila['Id Tutor'];
      const tutor_id = tutorRaw ? Number(tutorRaw) : null;
      
      const color_identificador = fila['Color'] || fila['color'] || '#3ABEF9';

      if (nombre) {
        try {
          const existe = await this.grupoRepository.findOne({ where: { nombre } });
          
          if (!existe) {
           await this.create({
              nombre,
              abreviatura,
              grado,
              id_turno,
              id_division,
              tutor_id,
              color_identificador,
            } as any);
            totalInsertados++;
          } else {
            omitidos++;
          }
        } catch (error: any) {
          console.error(`Error al insertar el grupo ${nombre}:`, error.message);
        }
      }
    }

    return {
      totalFilasLeidas: filas.length,
      totalInsertados,
      omitidos,
    };
  }

  // READ ALL
  async findAll(): Promise<Grupo[]> {
    return this.grupoRepository.find({
        relations: ['division', 'turno', 'tutor', 'tutor.usuario'], 
    });
  }

  // READ ONE (Corregido: 'divisiones' cambiado a 'division')
  async findOne(id: number): Promise<Grupo> {
    const grupo = await this.grupoRepository.findOne({
      where: { id },
      relations: ['turno', 'division', 'tutor', 'tutor.usuario'],
    });

    if (!grupo) {
      throw new NotFoundException(`Grupo con ID "${id}" no encontrado.`);
    }
    return grupo;
  }

  // UPDATE (Corregido: 'divisiones' cambiado a 'division' en la recarga posterior)
  async update(id: number, updateGrupoDto: UpdateGrupoDto): Promise<Grupo> {
    const { 
        nombre, abreviatura, grado, 
        id_turno, id_division, tutor_id,
        color_identificador,
        ...rest 
    } = updateGrupoDto;

    const updateObject = {
        ...rest, 
        ...(nombre !== undefined && { nombre }),
        ...(abreviatura !== undefined && { abreviatura }),
        ...(grado !== undefined && { grado }),
        ...(id_turno !== undefined && { id_turno }), 
        ...(id_division !== undefined && { id_division }),
        ...(tutor_id !== undefined && { tutor_id }),
        ...(color_identificador !== undefined && { colorIdentificador: color_identificador }), 
    };

    const result = await this.grupoRepository.update(id, updateObject);
    
    if (result.affected === 0) {
      throw new NotFoundException(`Grupo con ID "${id}" no encontrado.`);
    }

    const updatedGrupo = await this.grupoRepository.findOne({
      where: { id },
      relations: ['turno', 'division', 'tutor', 'tutor.usuario'],
    });

    if (!updatedGrupo) {
      throw new NotFoundException(`Grupo con ID "${id}" no encontrado después de actualizar.`);
    }
    return updatedGrupo;
  }

  // DELETE
  async remove(id: number): Promise<void> {
    const result = await this.grupoRepository.delete(id);

    if (result.affected === 0) {
      throw new NotFoundException(`Grupo con ID "${id}" no encontrado.`);
    }
  }
}