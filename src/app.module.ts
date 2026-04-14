import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './entities/user.entity';
import { UsuarioController } from './app.controller';
import { UsuarioService } from './app.service';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: 'localhost',
      port: 3306,
      username: 'root',
      password: 'admin',
      database: 'tresa',
      entities: [User],
      synchronize: true, 
      logging: true,     
    }),
    TypeOrmModule.forFeature([User]), 
  ],
  controllers: [UsuarioController],
  providers: [UsuarioService],
})
export class AppModule {}