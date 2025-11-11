import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { EspecialidadComponent } from '../especialidad/especialidad';
import { MedicoComponent } from '../medico/medico';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, EspecialidadComponent, MedicoComponent],
  template: `
    <div class="container mt-4">
      <h2 class="mb-4 text-center">Gestión Médica</h2>
      <app-especialidad></app-especialidad>
      <hr />
      <app-medico></app-medico>
    </div>
  `,
})
export class AppComponent {}
