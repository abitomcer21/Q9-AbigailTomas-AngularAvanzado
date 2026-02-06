import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-formulario-email',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './formulario-email.html',
  styleUrls: ['./formulario-email.css']
})
export class FormularioEmail {
  email: string = '';
  
  limpiarEmail() {
    this.email = '';
  }
}
