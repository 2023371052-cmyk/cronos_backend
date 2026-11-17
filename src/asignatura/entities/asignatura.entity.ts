// src/asignatura/entities/asignatura.entity.ts

import { Entity, PrimaryGeneratedColumn, Column, ManyToMany, JoinTable } from 'typeorm';
import { Division } from '../../division/entities/division.entity'; 

@Entity('asignatura') 
export class Asignatura {

  @PrimaryGeneratedColumn() 
  id: number;

  @Column({ type: 'varchar', length: 150 })
  nombre: string;

  @Column({ type: 'varchar', length: 20 })
  abreviatura: string;

  @Column({ name: 'color_identificador', type: 'varchar', length: 7, nullable: true })
  colorIdentificador: string;

  @Column({ type: 'varchar' }) 
  tipo: string;

  @Column({ name: 'horas_semanales', type: 'int', nullable: true, default: 0 })
  horasSemanales: number;

  @Column({ name: 'duracion_bloque_horas_min', type: 'int', nullable: true, default: 0 })
  duracionBloqueHorasMin: number;

  @Column({ name: 'duracion_bloque_horas_max', type: 'int', nullable: true, default: 0 })
  duracionBloqueHorasMax: number;

  // --- RELACIÓN MANY-TO-MANY (Múltiples Divisiones) ---
  @ManyToMany(() => Division, (division) => division.asignaturas, { cascade: true, eager: true })
  @JoinTable({
    name: 'asignatura_division', // 👈 Nombre de tu tabla intermedia en PostgreSQL
    joinColumn: { name: 'asignatura_id', referencedColumnName: 'id' },
    inverseJoinColumn: { name: 'division_id', referencedColumnName: 'id' },
  })
  divisiones: Division[]; // 👈 Ahora es un arreglo de divisiones
}