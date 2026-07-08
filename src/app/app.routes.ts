import { Routes } from '@angular/router';
import { ListaMascotasComponent } from './components/lista-mascotas/lista-mascotas.component';
import { FormularioMascotaComponent } from './components/formulario-mascota/formulario-mascota.component';
import { ListaCitasComponent } from './components/lista-citas/lista-citas.component';
import { FormularioCitaComponent } from './components/formulario-cita/formulario-cita.component';

export const routes: Routes = [
  { path: '', redirectTo: '/mascotas', pathMatch: 'full' }, 
  { path: 'mascotas', component: ListaMascotasComponent },
  { path: 'mascotas/nueva', component: FormularioMascotaComponent },
  { path: 'citas', component: ListaCitasComponent },
  { path: 'citas/nueva', component: FormularioCitaComponent }
];