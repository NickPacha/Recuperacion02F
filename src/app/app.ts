import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http'; // ✅ Importante
import { AppComponent } from './components/app/app'; 

// Si tienes componentes como Especialidad y Medico:
import { EspecialidadComponent } from './components/especialidad/especialidad';
import { MedicoComponent } from './components/medico/medico';

@NgModule({
  declarations: [
    AppComponent,
    EspecialidadComponent,
    MedicoComponent
  ],
  imports: [
    BrowserModule,
    ReactiveFormsModule,
    HttpClientModule // ✅ Aquí se habilitan las peticiones HTTP
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
