import { Directive, HostBinding, HostListener } from '@angular/core';

@Directive({
  selector: '[appResaltado]', 
  standalone: true
})
export class ResaltadoDirective {
  

  @HostBinding('style.transform') transformacion: string = 'scale(1)';
  @HostBinding('style.transition') transicion: string = 'all 0.3s ease';
  @HostBinding('style.box-shadow') sombra: string = '0 4px 8px rgba(0,0,0,0.1)';

  
  @HostListener('mouseenter') alEntrar() {
    this.transformacion = 'scale(1.05)'; // Crece un 5%
    this.sombra = '0 8px 16px rgba(0,0,0,0.3)'; // Sombra más fuerte
  }

  @HostListener('mouseleave') alSalir() {
    this.transformacion = 'scale(1)'; // Vuelve a su tamaño
    this.sombra = '0 4px 8px rgba(0,0,0,0.1)';
  }
}