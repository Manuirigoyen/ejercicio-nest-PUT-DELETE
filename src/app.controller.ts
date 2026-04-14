import { Body, Controller, Delete, Get, Post, Put, Param, NotFoundException } from '@nestjs/common';
import { UsuarioService } from './app.service';
import { User } from './entities/user.entity';

@Controller('/usuarios')
export class UsuarioController {
  constructor(private readonly usuarioService: UsuarioService) {}

  @Get()
  getHelloController(): Promise<User[]> {
    return this.usuarioService.getHelloService();
  }

  @Post()
  postHelloController(@Body() newUser: User): Promise<string> {
    return this.usuarioService.postHelloService(newUser);
  }

  @Delete(':id')
  async remove(@Param('id') id: number): Promise<void> {
    return await this.usuarioService.deleteHelloService(id);
  }

  @Put(':id')
  async update(@Param('id') id: number, @Body() updateUser: User): Promise<User> {
    return await this.usuarioService.putHelloService(id, updateUser);
  }
}
