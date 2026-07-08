import { Injectable, signal } from '@angular/core';
import { Animal, Perro, Gato, IDueno, ICita, IHistorialMedico } from '../models/clinica.model';

@Injectable({
  providedIn: 'root'
})
export class ClinicaService {
  private mascotas = signal<Animal[]>([]);
  private citas = signal<ICita[]>([]);

  constructor() {
    const duenoJuan: IDueno = { id: 1, nombre: "Juan Pérez", telefono: "555-1234" };
    const miPerro = new Perro(101, "Bobi", duenoJuan, "Pastor Alemán");
    const miGato = new Gato(102, "Luana", duenoJuan, true);

    const historiaBobi: IHistorialMedico = {
      fecha: "2023-10-15",
      diagnostico: "Gripe canina",
      tratamiento: "Antibióticos y reposo"
    };
    miPerro.agregarHistorial(historiaBobi);

    this.mascotas.set([miPerro, miGato]);
    this.citas.set([{ mascotaId: 101, fecha: "2023-11-20", hora: "10:00", motivo: "Vacunación" }]);
  }

  getMascotas() { 
    return this.mascotas; 
  }

  getCitas() { 
    return this.citas; 
  }

  agregarMascota(mascota: Animal): void {
    this.mascotas.update(mascotas => [...mascotas, mascota]);
  }

  agregarCita(cita: ICita): void {
    this.citas.update(citas => [...citas, cita]);
  }


  getMascotaById(id: number): Animal | undefined {
    return this.mascotas().find(mascota => mascota.id === id);
  }
}