import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ClinicaService } from '../../services/clinica.service';
import { Animal, IHistorialMedico } from '../../models/clinica.model';
import { DetalleMascotaPipe } from '../../pipes/detalle-mascota.pipe';
import { ResaltadoDirective } from '../../directives/resaltado.directive';

@Component({
  selector: 'app-lista-mascotas',
  standalone: true,
  imports: [
    DetalleMascotaPipe,
    ResaltadoDirective,
    FormsModule
  ],
  templateUrl: './lista-mascotas.component.html',
  styleUrls: ['./lista-mascotas.component.css']  
})
export class ListaMascotasComponent {
  clinicaService = inject(ClinicaService);
  mascotas = this.clinicaService.getMascotas();

 
  diagnosticos: { [key: number]: string } = {};
  tratamientos: { [key: number]: string } = {};

  agregarHistorial(mascota: Animal) {
    
    const diag = this.diagnosticos[mascota.id];
    const trat = this.tratamientos[mascota.id];

    if (diag && trat) {
      const registro: IHistorialMedico = {
        fecha: new Date().toISOString().slice(0, 10),
        diagnostico: diag,
        tratamiento: trat
      };
      mascota.agregarHistorial(registro);


      this.diagnosticos[mascota.id] = '';
      this.tratamientos[mascota.id] = '';
    }
  }
}