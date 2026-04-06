import { Injectable } from '@nestjs/common';
import { Car } from './interfaces/Car.interface';

@Injectable()
export class CarService {

  private cars: Car[] = [
    { id: 1, brand: 'Chevrolet Camaro', year: 2006 },
    { id: 2, brand: 'Ford Mustang', year: 2010 },
    { id: 3, brand: 'BMW M3', year: 2020 },
  ];

  //GET 
  getHelloService(): Car[] {
    return this.cars;
  }

  //POST 
  postHelloService(newCar: Car): string {
    console.log("Nuevo auto:", newCar);
    this.cars.push(newCar);
    console.log("autos", this.cars);
    
    return 'Auto agregado correctamente!  🤗';
  }

  //DELETE 
  deleteHelloService(idCar: number): string {
    const index = this.cars.findIndex(car => car.id === idCar);
    if (index !== -1) {
      this.cars.splice(index, 1);
      return 'Auto eliminado correctamente!';
    }
    return 'Auto no encontrado!';
  }

  // PUT 
  putHelloService(updateCar: Car): string {
    const index = this.cars.findIndex(car => car.id === updateCar.id);
    if (index !== -1) {
      this.cars[index] = updateCar; 
      return 'Auto actualizado correctamente!';
    }
    return 'Auto no encontrado!';
  }

}