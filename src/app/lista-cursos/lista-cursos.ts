import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CursosForm } from '../cursos-form/cursos-form';
import { CursosItem } from '../cursos-item/cursos-item';

interface Curso {
  id: number;
  nombre: string;
  docente: string;
  activo: boolean;
}

@Component({
  selector: 'app-lista-cursos',
  standalone: true,
  imports: [CommonModule, CursosForm, CursosItem],
  templateUrl: './lista-cursos.html',
  styleUrl: './lista-cursos.css',
})
/* Ese es el componente padre, tiene el array de cursos y coordina la
comunicación entre el formulario y los ítems. Recibe el evento del formulario para agregar y recibe el evento de los ítems
para eliminar. */
export class ListaCursos {
  titulo = 'Gestión de Cursos';

  cursos: Curso[] = [
    {
      id: 1,
      nombre: 'Desarrollo de Aplicaciones Web',
      docente: 'Ing. Joel Barba',
      activo: true
    },
    {
      id: 2,
      nombre: 'Matemáticas',
      docente: 'Lcda. Leonela Pibaque Choez',
      activo: true
    },
    {
      id: 3,
      nombre: 'Física',
      docente: 'Ing. Yanza',
      activo: false
    },
    {
      id: 4,
      nombre: 'Lenguaje',
      docente: 'Ing. Marco Piguabe',
      activo: false
    },
  ];

  // metodo para agregar curso
  agregarCurso(curso: Curso) {
    // Generar id , sumandole +1 al del componente cursos-form de cuando se agrega curso,
    // ya que arranca desde el id 0
    const nuevoId = this.cursos.length > 0
      ? Math.max(...this.cursos.map(c => c.id)) + 1
      : 1;

    curso.id = nuevoId;
    this.cursos.push(curso);
  }

  //metodo para eliminar curso
  eliminarCurso(id: number) {
    this.cursos = this.cursos.filter(c => c.id !== id);
  }
}
