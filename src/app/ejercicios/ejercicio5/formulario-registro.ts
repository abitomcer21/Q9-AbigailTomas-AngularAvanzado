import { Component } from '@angular/core';
import { FormGroup, FormControl, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-formulario-registro',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './formulario-registro.html',
  styleUrls: ['./formulario-registro.css']
})
export class FormularioRegistroComponent {
  registroForm = new FormGroup({
    email: new FormControl('', [
      Validators.required,
      Validators.email
    ]),
    password: new FormControl('', [
      Validators.required,
      Validators.minLength(6)
    ])
  });

  onSubmit() {
    if (this.registroForm.valid) {
      const formData = this.registroForm.value;
      alert(`Registro exitoso!\nEmail: ${formData.email}\nPassword: ${formData.password}`);
      this.registroForm.reset();
    }
  }

  onReset() {
    this.registroForm.reset();
  }

  get email() {
    return this.registroForm.get('email');
  }

  get password() {
    return this.registroForm.get('password');
  }
}
