import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-modal-libro',
  standalone: true,
  templateUrl: './modal-libro.html',
  styleUrls: ['./modal-libro.css']
})
export class ModalLibro {
  @Input() libro: any;
  @Output() cerrarModal = new EventEmitter<void>();

  cerrar() {
    this.cerrarModal.emit();
  }
}