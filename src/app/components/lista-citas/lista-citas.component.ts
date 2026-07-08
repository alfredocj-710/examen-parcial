import { Component, inject } from '@angular/core';
import { ClinicaService } from '../../services/clinica.service';

@Component({
  selector: 'app-lista-citas',
  standalone: true,
  imports: [],
  templateUrl: './lista-citas.component.html',
  styleUrls: ['./lista-citas.component.css']
})
export class ListaCitasComponent {
  clinicaService = inject(ClinicaService);
  citas = this.clinicaService.getCitas();

  obtenerNombreMascota(id: number): string {
    const mascota = this.clinicaService.getMascotaById(id);
    if (mascota) {
      return mascota.nombre;
    }
    return 'Desconocido';
  }
}