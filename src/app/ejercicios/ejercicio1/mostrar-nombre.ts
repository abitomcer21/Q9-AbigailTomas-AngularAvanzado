import { Component } from '@angular/core';

@Component({
  selector: 'app-mostrar-nombre',
  standalone: true,
  templateUrl: './mostrar-nombre.html',
  styleUrls: ['./mostrar-nombre.css'],
})
export class MostrarNombre {
  nombre: string = 'Abigail Tomás Cervera';
  botonDesactivado: boolean = true;
}
