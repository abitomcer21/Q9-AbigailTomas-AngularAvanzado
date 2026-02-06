
import { Routes } from '@angular/router';
import { MostrarNombre } from './ejercicios/ejercicio1/mostrar-nombre';
import { ContadorComponent } from './ejercicios/ejercicio2/contador-component';
import { FormularioEmail } from './ejercicios/ejercicio3/formulario-email';
import { FormularioReactivo } from './ejercicios/ejercicio4/formulario-reactivo';
import { FormularioRegistroComponent } from './ejercicios/ejercicio5/formulario-registro';
import { NuevaTarea } from './ejercicios/ejercicio6/nueva-tarea';
import { ListadoLibros } from './listado-libros/listado-libros';

export const routes: Routes = [
	{ path: '', redirectTo: '/ejercicio1', pathMatch: 'full' },
	{ path: 'ejercicio1', component: MostrarNombre },
	{ path: 'ejercicio2', component: ContadorComponent },
	{ path: 'ejercicio3', component: FormularioEmail },
	{ path: 'ejercicio4', component: FormularioReactivo },
	{ path: 'ejercicio5', component: FormularioRegistroComponent },
	{ path: 'ejercicio6', component: NuevaTarea },
	{ path: 'ejercicio7', component: ListadoLibros },
];
