import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ModalLibro } from '../modal-libro/modal-libro';

@Component({
  selector: 'app-listado-libros',
  standalone: true,
  imports: [CommonModule, ModalLibro],
  templateUrl: './listado-libros.html',
  styleUrls: ['./listado-libros.css']
})


export class ListadoLibros {
  libros = [
    {
      titulo: 'El mundo amarillo',
      autor: 'Albert Espinosa',
      anoPublicacion: '2008',
      editorial: 'Grijalbo ',
      paginasTotales: '176',
      descripcion: 'Es un relato autobiográfico optimista nacido de sus diez años de lucha contra el cancer. Propone un cambio de perspectiva sobre la vida, la enfermedad y la amistad.'
    },
    {
      titulo: 'El cuco de cristal',
      autor: 'Javier Castillo',
      anoPublicacion: '2025',
      editorial: 'Suma de letras',
      paginasTotales: '488',
      descripcion: 'Trepidante thriller de misterio que sigue a Cora Merlo, que decide conocer a la familia del donante de su corazón. Allí descubre secretos familiares y una serie de desapariciones sin resolver.'
    },
    {
      titulo: 'El día que sueñes con flores salvajes',
      autor: 'Paola Calasanz',
      anoPublicacion: '2017 ',
      editorial: 'Roca Editorial',
      paginasTotales: '272 ',
      descripcion: 'Flor es una fotógrafa de éxito españoila que vive en Nueva York con su novio rico. A pesar de su naturaleza, Flor goza de una vida estable y feliz hasta que se cruza con Jake.'
    },
    {
      titulo: 'Lo que encontré bajo el sofá',
      autor: 'Eloy Moreno',
      anoPublicacion: '2013',
      editorial: 'Ediciones B ',
      paginasTotales: '416 ',
      descripcion: 'Narra la historia de Alicia, una profesora que se traslada a Toledo por trabajo. Trata temas como la crisis, la infidelidad y el bullying.'
    },
  ]

  libroSeleccionado: any = null;

  mostrarModal: boolean = false;

  seleccionarLibro(libro: any) {
    this.libroSeleccionado = libro;
    this.mostrarModal = true;
  }
  cerrarModal() {
    this.mostrarModal = false;
    this.libroSeleccionado = null;
  }
}
