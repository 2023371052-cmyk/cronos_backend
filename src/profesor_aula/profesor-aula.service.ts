import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ProfesorAula } from './entities/profesor-aula.entity';
import { CreateProfesorAulaDto } from './dto/create-profesor-aula.dto';
import { UpdateProfesorAulaDto } from './dto/update-profesor-aula.dto';

@Injectable()
export class ProfesorAulaService {
  constructor(
    @InjectRepository(ProfesorAula)
    private readonly profesorAulaRepo: Repository<ProfesorAula>,
  ) {}

  async create(dto: CreateProfesorAulaDto) {
    const { id_profesor, id_aula, id_asignatura, id_periodo, id_profesor_asignatura } = dto as any;
    
    const nuevo = this.profesorAulaRepo.create({
      id_periodo: Number(id_periodo),
      id_profesor_asignatura: id_profesor_asignatura ? Number(id_profesor_asignatura) : null,
      edificio: undefined,
      profesor: id_profesor ? { id: Number(id_profesor) } : null,
      aula: id_aula ? { id: Number(id_aula) } : null,
      asignatura: id_asignatura ? { id: Number(id_asignatura) } : null,
    } as any);

    return await this.profesorAulaRepo.save(nuevo);
  }

  findAll() {
    return this.profesorAulaRepo.find({
      relations: ['profesor', 'profesor.usuario', 'asignatura', 'aula', 'aula.edificio'],
    });
  }

  async findOne(id: number) {
    const registro = await this.profesorAulaRepo.findOne({
      where: { id: id },
      relations: ['profesor', 'profesor.usuario', 'asignatura', 'aula', 'aula.edificio'],
    });

    if (!registro) throw new NotFoundException('Registro no encontrado');

    return registro;
  }

  async update(id: number, dto: UpdateProfesorAulaDto) {
    const registro = await this.findOne(id);
    const { id_aula, id_asignatura, id_profesor_asignatura, ...rest } = dto as any;

    // Actualizamos propiedades normales
    Object.assign(registro, rest);

    // Si viene id_aula, actualizamos la relación de forma explícita
    if (id_aula !== undefined) {
      registro.aula = id_aula ? ({ id: Number(id_aula) } as any) : null;
    }

    // Si viene id_asignatura, actualizamos la relación de forma explícita
    if (id_asignatura !== undefined) {
      registro.asignatura = id_asignatura ? ({ id: Number(id_asignatura) } as any) : null;
    }

    // Si viene id_profesor_asignatura, lo actualizamos de forma segura
    if (id_profesor_asignatura !== undefined) {
      (registro as any).id_profesor_asignatura = id_profesor_asignatura ? Number(id_profesor_asignatura) : null;
    }

    return await this.profesorAulaRepo.save(registro);
  }

  async remove(id: number) {
    const registro = await this.findOne(id);
    return await this.profesorAulaRepo.remove(registro);
  }
}