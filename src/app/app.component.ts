import { Component } from '@angular/core';
import { ListaMascotasComponent } from './components/lista-mascotas/lista-mascotas.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ListaMascotasComponent], 
  template: `
    <app-lista-mascotas></app-lista-mascotas>
  `,
  styles: []
})
export class AppComponent {}