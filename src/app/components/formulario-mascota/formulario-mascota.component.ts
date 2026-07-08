import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ClinicaService } from '../../services/clinica.service';
import { Perro, Gato, IDueno } from '../../models/clinica.model';

@Component({
  selector: 'app-formulario-mascota',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './formulario-mascota.component.html',
  styleUrls: ['./formulario-mascota.component.css']
})
export class FormularioMascotaComponent {
  clinicaService = inject(ClinicaService);

  nuevaEspecie: string = 'Perro';
  nuevoNombre: string = '';
  nuevoDuenoNombre: string = '';
  nuevoDuenoTelefono: string = '';
  nuevaRaza: string = '';
  nuevoIndoor: string = 'no'; 

  guardarMascota() {
    const nuevoId = Math.floor(Math.random() * 1000) + 200;
    const dueno: IDueno = { 
      id: nuevoId, 
      nombre: this.nuevoDuenoNombre, 
      telefono: this.nuevoDuenoTelefono 
    };

    if (this.nuevaEspecie === 'Perro') {
      const perro = new Perro(nuevoId, this.nuevoNombre, dueno, this.nuevaRaza);
      this.clinicaService.agregarMascota(perro);
    } else {
  
      const esDeInterior = this.nuevoIndoor === 'si'; 
      const gato = new Gato(nuevoId, this.nuevoNombre, dueno, esDeInterior);
      this.clinicaService.agregarMascota(gato);
    }

   
    this.nuevoNombre = '';
    this.nuevoDuenoNombre = '';
    this.nuevoDuenoTelefono = '';
    this.nuevaRaza = '';
    this.nuevoIndoor = 'no'; //
  }
}