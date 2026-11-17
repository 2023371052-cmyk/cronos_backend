import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('periodo')
export class Periodo {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 100 })
  nombre: string;

  @Column({ name: 'fecha_inicio', type: 'date' })
  fechaInicio: Date;

  @Column({ name: 'fecha_fin', type: 'date' })
  fechaFin: Date;

  @Column({ name: 'privilegio_default', type: 'varchar', nullable: true })
  privilegioDefault: string;

  @Column({ type: 'boolean', default: false })
  activo: boolean;
}