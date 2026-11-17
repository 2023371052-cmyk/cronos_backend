import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Grupo } from '../../grupo/entities/grupo.entity';
import { Usuario } from '../../auth/entities/usuario.entity';

@Entity('turno')
export class Turno {
  // --- COLUMNAS PRINCIPALES ---

  @PrimaryGeneratedColumn()
  id: number; // int4

  @Column({ type: 'varchar', length: 100 })
  nombre: string;

  @Column({ name: 'dia_inicio', type: 'int' })
  diaInicio: number; // int2

  @Column({ name: 'dia_fin', type: 'int' })
  diaFin: number; // int2

  @Column({ name: 'hora_inicio', type: 'time' })
  horaInicio: string; // time(6)

  @Column({ name: 'hora_fin', type: 'time' })
  horaFin: string; // time(6)

  // --- RELACIONES INVERSAS (ONE-TO-MANY) ---

  // Un turno tiene muchos grupos
  @OneToMany(() => Grupo, (grupo) => grupo.turno)
  grupos: Grupo[];

  // Un turno tiene muchos administradores/coordinadores
  @OneToMany(() => Usuario, (usuario) => usuario.turno)
  administradores: Usuario[];
}