import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { Estudiante } from '../../estudiantes/entities/estudiante.entity';
import { Profesor } from '../../profesor/entities/profesor.entity';
import { Asignatura } from '../../asignatura/entities/asignatura.entity';

export enum EstadoAsesoria {
    PENDIENTE = 'pendiente',
    ACEPTADA = 'aceptada',
    RECHAZADA = 'rechazada',
    COMPLETADA = 'completada'
}

@Entity('asesoria')  // 👈 Cambiado de 'asesoria_academica' a 'asesoria'
export class Asesoria {
    @PrimaryGeneratedColumn()
    id!: number;

    @Column({ name: 'id_estudiante' })
    id_estudiante!: number;

    @ManyToOne(() => Estudiante)
    @JoinColumn({ name: 'id_estudiante' })
    estudiante!: Estudiante;

    @Column({ name: 'id_profesor' })
    id_profesor!: number;

    @ManyToOne(() => Profesor)
    @JoinColumn({ name: 'id_profesor' })
    profesor!: Profesor;

    @Column({ name: 'id_asignatura' })
    id_asignatura!: number;

    @ManyToOne(() => Asignatura)
    @JoinColumn({ name: 'id_asignatura' })
    asignatura!: Asignatura;

    @Column({ type: 'date' })
    fecha_asesoria!: string;

    @Column({ type: 'time' })
    hora_asesoria!: string;

    @Column({ type: 'text', nullable: true })
    tema_duda!: string;

    @Column({
        type: 'enum',
        enum: EstadoAsesoria,
        default: EstadoAsesoria.PENDIENTE
    })
    estado!: EstadoAsesoria;

    @CreateDateColumn({ type: 'timestamptz' })
    fecha_creacion!: Date;
}