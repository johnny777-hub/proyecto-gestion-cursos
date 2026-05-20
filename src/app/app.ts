import { Component } from '@angular/core';
import { Encabezado } from './encabezado/encabezado';
import { PiePagina } from './pie-pagina/pie-pagina';
import { ListaCursos } from './lista-cursos/lista-cursos';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Encabezado, PiePagina, ListaCursos],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  titulo = 'Gestión de Cursos';
}
