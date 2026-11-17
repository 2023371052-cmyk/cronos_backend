import {
  Entity, PrimaryGeneratedColumn, Column, OneToOne, JoinColumn,
  ManyToOne, ManyToMany, JoinTable, OneToMany,
} from 'typeorm';
import { Usuario } from '../../auth/entities/usuario.entity';
import { Division } from '../../division/entities/division.entity';
import { Turno } from '../../turno/entities/turno.entity';
import { Grupo } from '../../grupo/entities/grupo.entity';
import { HorarioProfesor } from '../../horario_profesor/entities/horario_profesor.entity';

@Entity('profesor')
export class Profesor {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ name: 'id_usuario' })
  id_usuario!: number;

  @OneToOne(() => Usuario, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'id_usuario' })
  usuario!: Usuario;

  @Column({ name: 'abreviatura_nombre', length: 10, nullable: true })
  abreviatura_nombre?: string;

  @Column({ name: 'color_calendario', length: 20, default: '#3ABEF9' })
  color_calendario!: string;

  @Column({ length: 20, nullable: true })
  telefono?: string;

  @Column({ length: 100, nullable: true })
  titulo?: string;

  @Column({ name: 'es_psicologo', default: false })
  es_psicologo!: boolean;

  @Column({ name: 'id_division', nullable: true })
  id_division?: number | null;

  @ManyToOne(() => Division, { nullable: true })
  @JoinColumn({ name: 'id_division' })
  division?: Division;

  @ManyToMany(() => Turno, { eager: true }) 
  @JoinTable({
    name: 'profesor_turnos',
    joinColumn: { name: 'id_profesor', referencedColumnName: 'id' },
    inverseJoinColumn: { name: 'id_turno', referencedColumnName: 'id' },
  })
  turnos!: Turno[];

  @OneToMany(() => Grupo, (grupo) => grupo.tutor)
  gruposTutorados!: Grupo[];

  @OneToMany(() => HorarioProfesor, (horario) => horario.profesor)
  horarios!: HorarioProfesor[];
}