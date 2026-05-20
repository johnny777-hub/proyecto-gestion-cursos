import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

//cursos-form es el que emite los eventos al padre con los datos ingresados
interface Curso {
  id: number;
  nombre: string;
  docente: string;
  activo: boolean;
}

@Component({
  selector: 'app-cursos-form',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './cursos-form.html',
  styleUrl: './cursos-form.css',
})
export class CursosForm {
  nombre = '';
  docente = '';
  activo = true;

  @Output() cursoAgregado = new EventEmitter<Curso>();

  //metodo para agregar curso y mandarlo al componente padre
  agregarCurso() {
    if (this.nombre.trim() === '' || this.docente.trim() === '') {
      return;
    }

    const nuevoCurso: Curso = {
      id: 0,
      nombre: this.nombre,
      docente: this.docente,
      activo: this.activo,
    };

    this.cursoAgregado.emit(nuevoCurso);

    // Limpiar formulario
    this.nombre = '';
    this.docente = '';
    this.activo = true;
    /*Este método se ejecuta cuando la persona hace clic en el botón "Agregar Curso". Línea por línea:
  •	La condición if valida que ni el nombre ni el docente estén vacíos. trim() elimina los espacios al inicio y final,
  así no permitimos cursos con solo espacios.
 •	return; sin valor , si la validación falla, sale del método y no hace nada más.
 •	Creo el objeto nuevoCurso con id: 0 porque el padre asignará el id correcto sumandole un +1
 •	this.cursoAgregado.emit(nuevoCurso) → dispara el evento llevando el nuevo curso al padre. El padre lo recibe como
  $event.
 •	y finalmmente se Limpia las variables del formulario para que el siguiente uso empiece en blanco.
  */
  }
}
