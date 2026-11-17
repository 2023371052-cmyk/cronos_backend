// src/asignatura/asignatura.service.ts

import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, In } from 'typeorm';
import { Asignatura } from './entities/asignatura.entity';
import { Division } from '../division/entities/division.entity'; // 👈 Asegúrate de ajustar esta ruta según la ubicación real de tu entidad Division
import { CreateAsignaturaDto } from './dto/create-asignatura.dto';
import { UpdateAsignaturaDto } from './dto/update-asignatura.dto';

@Injectable()
export class AsignaturaService {
  constructor(
    @InjectRepository(Asignatura)
    private readonly asignaturaRepository: Repository<Asignatura>,
    @InjectRepository(Division)
    private readonly divisionRepository: Repository<Division>, // 👈 Inyectamos el repositorio de Division
  ) {}

  async create(createAsignaturaDto: CreateAsignaturaDto): Promise<Asignatura> {
    const dtoAny = createAsignaturaDto as any;
    
    // 🔍 Extraemos el arreglo completo de IDs de divisiones
    const divisionIds = dtoAny.division_ids || [];
    
    // Buscamos todas las divisiones que coincidan con los IDs enviados
    const divisiones = divisionIds.length > 0 
      ? await this.divisionRepository.find({ where: { id: In(divisionIds) } }) 
      : [];
    
    const { 
        nombre, abreviatura, tipo, 
        color_identificador, 
        horas_semanales, 
        duracion_bloque_horas_min,
        duracion_bloque_horas_max,
        division_ids, 
        ...rest 
    } = dtoAny;
    
    const asignatura = this.asignaturaRepository.create({
        ...rest,
        nombre, 
        abreviatura, 
        tipo,
        divisiones, // 👈 Guardamos el arreglo completo de entidades de división
        colorIdentificador: color_identificador,
        horasSemanales: horas_semanales !== undefined ? Number(horas_semanales) : 0,
        duracionBloqueHorasMin: duracion_bloque_horas_min !== undefined ? Number(duracion_bloque_horas_min) : 0,
        duracionBloqueHorasMax: duracion_bloque_horas_max !== undefined ? Number(duracion_bloque_horas_max) : 0,
    });
    
    const saved = await this.asignaturaRepository.save(asignatura);
    return (Array.isArray(saved) ? saved[0] : saved) as unknown as Asignatura;
  }

  // Método para listar todas las asignaturas con su relación plural
  async findAll(): Promise<Asignatura[]> {
    return this.asignaturaRepository.find({
      relations: ['divisiones'], // 👈 Relación en plural
    });
  }

  // Método para buscar una asignatura por ID con su relación plural
  async findOne(id: number): Promise<Asignatura> {
    const asignatura = await this.asignaturaRepository.findOne({
      where: { id },
      relations: ['divisiones'], // 👈 Relación en plural
    });

    if (!asignatura) {
      throw new NotFoundException(`Asignatura con ID "${id}" no encontrada.`);
    }
    return asignatura;
  }

  async update(id: number, updateAsignaturaDto: UpdateAsignaturaDto): Promise<Asignatura> {
    const updateAny = updateAsignaturaDto as any;
    
    // Buscamos la asignatura existente
    const asignatura = await this.findOne(id);

    // 🔍 Si el frontend envió nuevos division_ids, actualizamos el arreglo de relaciones
    if (updateAny.division_ids !== undefined) {
      const divisionIds = updateAny.division_ids || [];
      asignatura.divisiones = divisionIds.length > 0 
        ? await this.divisionRepository.find({ where: { id: In(divisionIds) } }) 
        : [];
    }

    const { 
        nombre, abreviatura, tipo, 
        color_identificador, horas_semanales, 
        duracion_bloque_horas_min, duracion_bloque_horas_max, 
        division_ids, 
        ...rest 
    } = updateAny;
    
    // Asignación directa de propiedades al objeto recuperado
    if (nombre !== undefined) asignatura.nombre = nombre;
    if (abreviatura !== undefined) asignatura.abreviatura = abreviatura;
    if (tipo !== undefined) asignatura.tipo = tipo;
    if (color_identificador !== undefined) asignatura.colorIdentificador = color_identificador;
    if (horas_semanales !== undefined) asignatura.horasSemanales = Number(horas_semanales);
    if (duracion_bloque_horas_min !== undefined) asignatura.duracionBloqueHorasMin = Number(duracion_bloque_horas_min);
    if (duracion_bloque_horas_max !== undefined) asignatura.duracionBloqueHorasMax = Number(duracion_bloque_horas_max);
    
    // Copiamos cualquier propiedad extra del rest
    Object.assign(asignatura, rest);

    // Guardamos la entidad con sus nuevas relaciones actualizadas
    return this.asignaturaRepository.save(asignatura);
  }

  async remove(id: number): Promise<void> {
    const result = await this.asignaturaRepository.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException(`Asignatura con ID "${id}" no encontrada.`);
    }
  }
}