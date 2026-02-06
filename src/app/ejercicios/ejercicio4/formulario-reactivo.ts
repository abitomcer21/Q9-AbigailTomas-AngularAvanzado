import { Component } from '@angular/core';
import { FormControl, Validators, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-formulario-reactivo',
  standalone: true,
  imports: [ReactiveFormsModule],
  template: `
    <h2>Formulario Reactivo</h2>
    <input [formControl]="nombreControl" placeholder="Nombre">
    <button [disabled]="!nombreControl.valid">Enviar</button>
  `
})
export class FormularioReactivo {
  nombreControl = new FormControl('', Validators.required);
}
