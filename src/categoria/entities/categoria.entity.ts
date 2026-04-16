import { ApiProperty } from '@nestjs/swagger';
import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity({ name: 'tb_categorias' })
export class Categoria {

  @ApiProperty()
  @PrimaryGeneratedColumn()
  id!: number;

  @ApiProperty()
  @Column({ length: 100, nullable: false })
  nome!: string;

  @ApiProperty()
  @Column({ length: 255, nullable: true })
  descricao!: string;

  @ApiProperty()
  @Column({ type: 'boolean', default: true })
  ativo!: boolean;
  
}