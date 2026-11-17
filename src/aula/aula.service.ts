// src/aula/aula.service.ts

import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Aula } from './entities/aula.entity';
import { CreateAulaDto } from './dto/create-aula.dto';
import { UpdateAulaDto } from './dto/update-aula.dto';

@Injectable()
export class AulaService {
  constructor(
    @InjectRepository(Aula)
    private readonly aulaRepository: Repository<Aula>,
  ) {}

 // --- C: CREATE (Crear una nueva Aula) ---
  async create(createAulaDto: CreateAulaDto): Promise<Aula> {
    const { id_edificio, ...rest } = createAulaDto as any;

    const aula = this.aulaRepository.create({
      ...rest,
      edificio: id_edificio ? { id: Number(id_edificio) } : null,
    });

    return (await this.aulaRepository.save(aula)) as unknown as Aula;
  }

  // --- R: READ (Buscar todas las Aulas) ---
  async findAll(): Promise<Aula[]> {
    return this.aulaRepository.find({
      relations: ['edificio'],
    });
  }

  // --- R: READ (Buscar una Aula por ID) ---
  async findOne(id: number): Promise<Aula> {
    const aula = await this.aulaRepository.findOne({
      where: { id },
      relations: ['edificio'],
    });

    if (!aula) {
      throw new NotFoundException(`Aula con ID "${id}" no encontrada.`);
    }
    return aula;
  }

  // --- U: UPDATE (Actualizar una Aula) ---
  async update(id: number, updateAulaDto: UpdateAulaDto): Promise<Aula> {
    const aula = await this.findOne(id);
    const { id_edificio, ...rest } = updateAulaDto as any;

    // Actualizamos las propiedades normales
    this.aulaRepository.merge(aula, rest);

    // Si viene el id_edificio, actualizamos la relación
    if (id_edificio !== undefined) {
      aula.edificio = id_edificio ? { id: Number(id_edificio) } as any : null;
    }

    return await this.aulaRepository.save(aula);
  }

  // --- D: DELETE (Eliminar una Aula) ---
  async remove(id: number): Promise<void> {
    const result = await this.aulaRepository.delete(id);

    if (result.affected === 0) {
      throw new NotFoundException(`Aula con ID "${id}" no encontrada.`);
    }
  }
}