import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, ILike, DeleteResult } from 'typeorm';
import { Categoria } from '../entities/categoria.entity';

@Injectable()
export class CategoriaService {
  constructor(
    @InjectRepository(Categoria)
    private categoriaRepository: Repository<Categoria>,
  ) {}

  // 1. Buscar todos
  async findAll(): Promise<Categoria[]> {
    return await this.categoriaRepository.find();
  }

  // 2. Buscar por ID
  async findById(id: number): Promise<Categoria> {
    let categoria = await this.categoriaRepository.findOne({
      where: { id },
    });

    if (!categoria)
      throw new HttpException('Categoria não encontrada!', HttpStatus.NOT_FOUND);

    return categoria;
  }

  // 3. Buscar por Nome
  async findByNome(nome: string): Promise<Categoria[]> {
    return await this.categoriaRepository.find({
      where: { nome: ILike(`%${nome}%`) },
    });
  }

  // 4. Criar
  async create(categoria: Categoria): Promise<Categoria> {
    return await this.categoriaRepository.save(categoria);
  }

  // 5. Atualizar
  async update(categoria: Categoria): Promise<Categoria> {
    let buscaCategoria = await this.findById(categoria.id);

    if (!buscaCategoria || !categoria.id)
      throw new HttpException('Categoria não encontrada!', HttpStatus.NOT_FOUND);

    return await this.categoriaRepository.save(categoria);
  }

  // 6. Deletar
  async delete(id: number): Promise<DeleteResult> {
    let buscaCategoria = await this.findById(id);

    if (!buscaCategoria)
      throw new HttpException('Categoria não encontrada!', HttpStatus.NOT_FOUND);

    return await this.categoriaRepository.delete(id);
  }

  //7. Buscar por Ativo (Feature)
  async findByAtivo(): Promise<Categoria[]> {
    return await this.categoriaRepository.find({
        where: {
            ativo: true
        }
    });
}
}