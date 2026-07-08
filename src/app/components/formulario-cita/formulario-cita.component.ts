import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ClinicaService } from '../../services/clinica.service';
import { Animal } from '../../models/clinica.model';

@Component({
  selector: 'app-formulario-cita',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './formulario-cita.component.html',
  styleUrls: ['./formulario-cita.component.css']
})
export class FormularioCitaComponent {
  clinicaService = inject(ClinicaService);
  mascotas = this.clinicaService.getMascotas(); // Necesitamos la lista de mascotas para elegir cuál atiende

  mascotaIdSeleccionada: number = 0;
  nuevaFecha: string = '';
  nuevaHora: string = '';
  nuevoMotivo: string = '';

  agendarCita() {
    if (this.mascotaIdSeleccionada && this.nuevaFecha && this.nuevaHora && this.nuevoMotivo) {
      this.clinicaService.agregarCita({
        mascotaId: this.mascotaIdSeleccionada,
        fecha: this.nuevaFecha,
        hora: this.nuevaHora,
        motivo: this.nuevoMotivo
      });
      
      // Limpiar formulario
      this.mascotaIdSeleccionada = 0;
      this.nuevaFecha = '';
      this.nuevaHora = '';
      this.nuevoMotivo = '';
    }
  }
}