import { Injectable, NotFoundException } from '@nestjs/common'; // Agregamos NotFoundException
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './entities/user.entity';

@Injectable()
export class UsuarioService {
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
  ) {}

  async getHelloService(): Promise<User[]> {
    return await this.usersRepository.find();
  }

  async postHelloService(newUser: User): Promise<string> {
    await this.usersRepository.save(newUser);
    return 'Usuario agregado a la base de datos! 🤗';
  }
  async deleteHelloService(id: number): Promise<void> {
    const result = await this.usersRepository.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException(`Usuario con id ${id} no encontrado`);
    }
  }
  async putHelloService(id: number, updateUser: User): Promise<User> {
    const result = await this.usersRepository.update(id, updateUser);
    
    if (result.affected === 0) {
      throw new NotFoundException(`Usuario con id ${id} no encontrado`);
    }

    const userUpdated = await this.usersRepository.findOneBy({ id });
    return userUpdated!;
  }
}