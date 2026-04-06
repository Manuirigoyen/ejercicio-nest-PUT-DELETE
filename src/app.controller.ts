import { Body, Controller, Delete, Get, Post, Put, Param, NotFoundException } from '@nestjs/common'; // ¡Añadimos 'Param' y 'NotFoundException'!
import { CarService } from './app.service';
import type { Car } from './interfaces/Car.interface';

@Controller('/autos')
export class CarController {
  
  private readonly carService: CarService;

  constructor(carService: CarService) {
    this.carService = carService;
  }

  //GET
  @Get()//obtener
  getHelloController(): Car[] {
    return this.carService.getHelloService();
  }

  //POST 
  @Post()//agregar
  postHelloController(@Body() newCar: Car): string {
    return this.carService.postHelloService(newCar);
  }

  //DELETE
  @Delete(':id') //eliminar
  deleteHelloController(@Param('id') id: string): string { 
    // Convertimos el 'id' de string a number para pasarlo al servicio
    const result = this.carService.deleteHelloService(parseInt(id, 10)); 
    if (result === 'Auto no encontrado!') {
      throw new NotFoundException(`Auto con ID ${id} no encontrado para eliminar.`);
    }
    return result;
  }

  //PUT 
  @Put(':id') //actualizar
  putHelloController(@Param('id') id: string, @Body() updateCarData: Car): string { 
    const carToUpdate: Car = { ...updateCarData, id: parseInt(id, 10) };
    
    const result = this.carService.putHelloService(carToUpdate); 
    if (result === 'Auto no encontrado!') {
      throw new NotFoundException(`Auto con ID ${id} no encontrado para actualizar.`);
    }
    return result; 
  }
}