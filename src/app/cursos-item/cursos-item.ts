import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Curso {
  id: number;
  nombre: string;
  docente: string;
  activo: boolean;
}

@Component({
  selector: 'app-cursos-item',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './cursos-item.html',
  styleUrl: './cursos-item.css',
})
export class CursosItem {

  // Componente que recibe un curso desde el padre y
  // lo muestra como tarjeta. Tiene botones para cambiar el estado y eliminar.

  @Input() curso!: Curso;
  @Output() cursoEliminado = new EventEmitter<number>();
/*•	@Input() curso!: Curso → declara una propiedad que se llenará desde el padre.
El signo ! es el non-null assertion: le dice a TypeScript "confía, esta variable sí tendrá valor cuando se use". Sin el !,
TypeScript marcaría error porque las propiedades de clase deben inicializarse.
 •	@Output() cursoEliminado = new EventEmitter<number>() → declara un evento que emite un número (el id del curso).
 El padre lo escuchará para saber qué eliminar.
 */

  //El boton de cambiar estado de toda la vida 0000
  cambiarEstado() {
    this.curso.activo = !this.curso.activo;
  }

  //metodo para eliminar curso
  eliminarCurso() {
      this.cursoEliminado.emit(this.curso.id);
  }
  /*aqui weon, solo se emite el id del curso . El padre se encarga de filtrar el array y quitarlo.
   El hijo no toca el array directamente..*/
}
