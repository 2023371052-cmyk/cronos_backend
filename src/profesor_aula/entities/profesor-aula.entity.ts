import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { Profesor } from '../../profesor/entities/profesor.entity';
import { Aula } from '../../aula/entities/aula.entity';
import { Asignatura } from '../../asignatura/entities/asignatura.entity';

@Entity('profesor_aula')
export class ProfesorAula {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  id_periodo!: number;

  @Column({ name: 'id_profesor_asignatura', nullable: true })
  id_profesor_asignatura?: number;

  @ManyToOne(() => Profesor)
  @JoinColumn({ name: 'id_profesor' })
  profesor?: Profesor;

  @ManyToOne(() => Aula)
  @JoinColumn({ name: 'id_aula' })
  aula?: Aula;

  @ManyToOne(() => Asignatura, { eager: false, nullable: true })
  @JoinColumn({ name: 'id_asignatura' })
  asignatura?: Asignatura;
}