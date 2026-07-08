import { Pipe, PipeTransform } from '@angular/core';
import { Animal } from '../models/clinica.model';

@Pipe({
  name: 'detalleMascota',
  standalone: true
})
export class DetalleMascotaPipe implements PipeTransform {
  transform(mascota: Animal, propiedad: string): string {
    // En lugar de instanceof, usamos la especie que ya viene en el objeto
    if (mascota.especie === 'Perro' && propiedad === 'raza') {
      const perro = mascota as any; 
      return perro.raza || '';
    }
    
    if (mascota.especie === 'Gato' && propiedad === 'indoor') {
      const gato = mascota as any; 
      return gato.esIndoor ? 'Sí' : 'No';
    }
    
    return '';
  }
}