import { Injectable, ForbiddenException, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CitaPsicologica, EstadoCita } from './entities/cita-psicologica.entity';
import { CreateCitaPsicologicaDto } from './dto/create-cita-psicologica.dto';
import { Estudiante } from '../estudiantes/entities/estudiante.entity';
import { Profesor } from '../profesor/entities/profesor.entity';

@Injectable()
export class CitaPsicologicaService {
  constructor(
    @InjectRepository(CitaPsicologica)
    private readonly repo: Repository<CitaPsicologica>,

    @InjectRepository(Estudiante)
    private readonly estudianteRepo: Repository<Estudiante>,

    @InjectRepository(Profesor)
    private readonly profesorRepo: Repository<Profesor>,
  ) {}

  // NUEVO: Crear cita usando ID DIRECTO del estudiante (id_rol)
  async createDirect(idEstudianteDirecto: number, dto: CreateCitaPsicologicaDto) {
    console.log('=== CREANDO CITA PSICOLÓGICA ===');
    console.log('ID Estudiante directo (id_rol):', idEstudianteDirecto);

    // Buscar al estudiante por su ID DIRECTO (no por id_usuario)
    const estudiante = await this.estudianteRepo.findOne({ 
      where: { id: idEstudianteDirecto },
      relations: ['usuario', 'grupo']
    });

    if (!estudiante) {
      throw new NotFoundException(`No se encontró el estudiante con ID: ${idEstudianteDirecto}`);
    }

    console.log('Estudiante encontrado:', estudiante);

    // Verificar que el profesor existe y es psicólogo
    const profesor = await this.profesorRepo.findOne({
      where: { id: dto.id_profesor, es_psicologo: true },
      relations: ['usuario']
    });

    if (!profesor) {
      throw new ForbiddenException('El profesor seleccionado no es un psicólogo habilitado.');
    }

    try {
      const nueva = this.repo.create({ 
        id_estudiante: estudiante.id,
        id_profesor: profesor.id,
        fecha_cita: new Date(dto.fecha_cita),
        motivo_consulta: dto.motivo_consulta,
        estado: EstadoCita.PENDIENTE
      });
      
      const saved = await this.repo.save(nueva);
      console.log('Cita guardada con ID:', saved.id);
      
      return saved;
    } catch (error: any) {
      console.error('Error al crear cita:', error);
      throw error;
    }
  }

  // Mantener el método original por compatibilidad
  async create(idUsuarioToken: number, dto: CreateCitaPsicologicaDto) {
    const estudiante = await this.estudianteRepo.findOne({ 
      where: { id_usuario: idUsuarioToken },
      relations: ['usuario', 'grupo']
    });

    if (!estudiante) {
      throw new NotFoundException(`No eres un estudiante registrado en el sistema.`);
    }

    const profesor = await this.profesorRepo.findOne({
      where: { id: dto.id_profesor, es_psicologo: true },
      relations: ['usuario']
    });

    if (!profesor) {
      throw new ForbiddenException('El profesor seleccionado no es un psicólogo habilitado.');
    }

    try {
      const nueva = this.repo.create({ 
        id_estudiante: estudiante.id,
        id_profesor: profesor.id,
        fecha_cita: new Date(dto.fecha_cita),
        motivo_consulta: dto.motivo_consulta,
        estado: EstadoCita.PENDIENTE
      });
      return await this.repo.save(nueva);
    } catch (error: any) {
      console.error('Error al crear cita:', error);
      throw error;
    }
  }

  // NUEVO: Buscar citas por ID DIRECTO del estudiante (para usar con id_rol)
  async findByStudentId(idEstudiante: number) {
    console.log('=== BUSCANDO CITAS POR ID ESTUDIANTE DIRECTO ===');
    console.log('ID Estudiante (id_rol):', idEstudiante);
    
    const citas = await this.repo.find({ 
      where: { id_estudiante: idEstudiante },
      order: { fecha_cita: 'DESC' },
      relations: ['profesor', 'profesor.usuario']
    });

    console.log(`Citas encontradas: ${citas.length}`);
    
    // Transformar los datos para el frontend
    return citas.map(cita => ({
      id: cita.id,
      fecha_cita: cita.fecha_cita,
      hora_cita: this.formatHora(cita.fecha_cita),
      motivo_consulta: cita.motivo_consulta,
      estado: cita.estado,
      display_psicologo: cita.profesor?.usuario 
        ? `${cita.profesor.usuario.nombre || ''} ${cita.profesor.usuario.apellido_paterno || ''}`.trim()
        : 'Psicólogo',
      id_profesor: cita.id_profesor
    }));
  }

  async findAllByUserId(userId: number, role: 'estudiante' | 'profesor') {
    let citas: CitaPsicologica[] = [];

    if (role === 'estudiante') {
      const estudiante = await this.estudianteRepo.findOne({ 
        where: { id_usuario: userId } 
      });
      
      if (!estudiante) {
        return [];
      }
      
      citas = await this.repo.find({ 
        where: { id_estudiante: estudiante.id },
        order: { fecha_cita: 'DESC' },
        relations: ['estudiante', 'estudiante.usuario', 'estudiante.grupo', 'profesor', 'profesor.usuario']
      });
      
    } else if (role === 'profesor') {
      citas = await this.repo.find({ 
        where: { id_profesor: userId },
        order: { fecha_cita: 'DESC' },
        relations: ['estudiante', 'estudiante.usuario', 'estudiante.grupo', 'profesor', 'profesor.usuario']
      });
    }

    console.log(`📊 Encontradas ${citas.length} citas para ${role} con ID ${userId}`);
    
    return citas.map(cita => ({
      id: cita.id,
      fecha_cita: cita.fecha_cita,
      hora_cita: this.formatHora(cita.fecha_cita),
      motivo_consulta: cita.motivo_consulta,
      estado: cita.estado,
      id_estudiante: cita.id_estudiante,
      id_profesor: cita.id_profesor,
      estudiante: cita.estudiante ? {
        id: cita.estudiante.id,
        usuario: cita.estudiante.usuario ? {
          nombre: cita.estudiante.usuario.nombre,
          apellido_paterno: cita.estudiante.usuario.apellido_paterno,
          apellido_materno: cita.estudiante.usuario.apellido_materno
        } : null,
        grupo: cita.estudiante.grupo ? {
          nombre: cita.estudiante.grupo.nombre
        } : null
      } : null,
      profesor: cita.profesor ? {
        id: cita.profesor.id,
        usuario: cita.profesor.usuario ? {
          nombre: cita.profesor.usuario.nombre,
          apellido_paterno: cita.profesor.usuario.apellido_paterno,
          apellido_materno: cita.profesor.usuario.apellido_materno
        } : null
      } : null
    }));
  }

  // Helper: Formatear hora de la fecha
  private formatHora(fecha: Date): string {
    if (!fecha) return '';
    const date = new Date(fecha);
    const horas = date.getHours().toString().padStart(2, '0');
    const minutos = date.getMinutes().toString().padStart(2, '0');
    return `${horas}:${minutos}`;
  }

  async updateEstado(id: number, id_profesor: number, estado: string) {
    const cita = await this.repo.findOne({ 
      where: { id, id_profesor } 
    });
    
    if (!cita) {
      throw new NotFoundException('Cita no encontrada o no pertenece a este psicólogo.');
    }
    
    cita.estado = estado === 'finalizada' ? EstadoCita.FINALIZADA : EstadoCita.PENDIENTE;
    return await this.repo.save(cita);
  }

  async eliminar(id: number) {
    const cita = await this.repo.findOne({ where: { id } });
    
    if (!cita) {
      throw new NotFoundException(`Cita con ID ${id} no encontrada`);
    }
    
    await this.repo.delete(id);
    return { message: 'Cita eliminada correctamente' };
  }
}