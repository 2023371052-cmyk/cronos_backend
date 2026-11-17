import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToMany,
  ManyToMany,
} from 'typeorm';
import { Grupo } from '../../grupo/entities/grupo.entity';
import { Asignatura } from '../../asignatura/entities/asignatura.entity';
import { Edificio } from '../../edificio/entities/edificio.entity';
import { Usuario } from '../../auth/entities/usuario.entity';

@Entity('division')
export class Division {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 150 })
  nombre: string;

  @Column({ type: 'varchar', length: 20 })
  abreviatura: string;

  @OneToMany(() => Edificio, (edificio) => edificio.division)
  edificios: Edificio[];

  @OneToMany(() => Grupo, (grupo) => grupo.division)
  grupos: Grupo[];

  @ManyToMany(() => Asignatura, (asignatura) => asignatura.divisiones)
  asignaturas: Asignatura[];

  @OneToMany(() => Usuario, (usuario) => usuario.division)
  administradores: Usuario[];
}