import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CategoriaModule } from './categoria/categoria.module';
import { Categoria } from './categoria/entities/categoria.entity';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'mysql', 
      host: 'localhost',
      port: 3306, // Porta padrão do MySQL
      username: 'root',
      password: 'root', 
      database: 'db_farmacia',
      entities: [Categoria],
      synchronize: true, // cria as tabelas automaticamente
    }),
    CategoriaModule,

  ],
})
export class AppModule {}