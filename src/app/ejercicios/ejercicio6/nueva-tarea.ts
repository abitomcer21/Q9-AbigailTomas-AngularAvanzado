import { Component } from '@angular/core';
import { FormGroup, FormControl, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-nueva-tarea',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './nueva-tarea.html', 
  styleUrls: ['./nueva-tarea.css'] 
})

export class NuevaTarea {
  tareaForm = new FormGroup({
    nombreTarea: new FormControl('', [
      Validators.required,
      Validators.minLength(3)
    ]),
    
    fechaInicio: new FormControl('', Validators.required),
    
    fechaFin: new FormControl('', Validators.required),
    
    prioridad: new FormControl('', Validators.required),
    
    estado: new FormControl('', Validators.required),
    
    descripcion: new FormControl('')
  });

  // Getters
  get nombreTarea() { return this.tareaForm.get('nombreTarea'); }
  get fechaInicio() { return this.tareaForm.get('fechaInicio'); }
  get fechaFin() { return this.tareaForm.get('fechaFin'); }
  get prioridad() { return this.tareaForm.get('prioridad'); }
  get estado() { return this.tareaForm.get('estado'); }

  // Validación simple de fechas
  get fechaError(): string {
    const inicio = this.fechaInicio?.value;
    const fin = this.fechaFin?.value;
    
    if (inicio && fin) {
      const fechaInicio = new Date(inicio);
      const fechaFin = new Date(fin);
      
      if (fechaFin < fechaInicio) {
        return 'La fecha de fin debe ser posterior a la de inicio';
      }
    }
    
    return '';
  }

  // Enviar formulario
  onSubmit() {
    // Marcar como touched para mostrar errores
    this.tareaForm.markAllAsTouched();
    
    if (this.tareaForm.valid && !this.fechaError) {
      // confirm() como pide el ejercicio
      const confirmacion = confirm('¿Confirmas que deseas crear esta tarea?');
      
      if (confirmacion) {
        alert('Tarea creada correctamente');
        this.tareaForm.reset();
        this.tareaForm.markAsUntouched();
      }
    }
  }

  // Limpiar formulario
  onReset() {
    this.tareaForm.reset();
    this.tareaForm.markAsUntouched();
  }

  // Manejar prioridad (checkboxes)
  onPrioridadChange(valor: string) {
    // Si ya está seleccionado, deseleccionar
    if (this.prioridad?.value === valor) {
      this.prioridad?.setValue('');
    } else {
      this.prioridad?.setValue(valor);
    }
  }
}
